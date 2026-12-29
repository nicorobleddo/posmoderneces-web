/* ============================================================================
   POSMODERNECES — Web v2 · Motor de Audio Táctil (05_WEB/v2/audio.js)
   Tanda 2 · Web Audio API nativa (cero archivos MP3 externos, 100% offline):
   - Bus maestro: masterGain (0.85) -> DynamicsCompressorNode (-18 dB) -> out.
   - Desbloqueo asíncrono seguro: await ctx.resume() con cola única <= 80 ms
     para no perder el primer sonido en la primera interacción del usuario.
   - Buffer de ruido pre-cacheado una sola vez (cero GC por evento).
   - Gate global anti-fatiga (45 ms mínimo entre disparos, máx. 3 voces).
   - 4 impulsos sobrios (16–82 ms, filtrados < 2.4 kHz): tick, click, open,
     station, con cooldown individual y respeto reactivo a reduced-motion.
   ============================================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'posmo_v2_sound_v1';
  var ctx = null;
  var masterBus = null;
  var masterLevel = 0.85;
  var noiseBuf = null;
  var enabled = false;
  var unlocked = false;
  var reducedMotion = false;

  var lastAnyAt = 0;
  var lastByKind = { tick: 0, click: 0, open: 0, station: 0, rustle: 0 };
  var activeVoices = 0;
  var MAX_VOICES = 3;
  var GLOBAL_GATE_MS = 45;

  var pendingQueue = null; // { kind, arg, at }

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0') enabled = false;
  } catch (e) {}

  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mq) {
    reducedMotion = !!mq.matches;
    var onMqChange = function (e) { reducedMotion = !!e.matches; };
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onMqChange);
    else if (typeof mq.addListener === 'function') mq.addListener(onMqChange);
  }

  function isBlocked() {
    if (!enabled || reducedMotion) return true;
    if (window.POSMO_V2 && typeof window.POSMO_V2.isReviewOn === 'function' && window.POSMO_V2.isReviewOn()) {
      return true;
    }
    return false;
  }

  function buildMasterBus(ac) {
    var gain = ac.createGain();
    gain.gain.setValueAtTime(masterLevel, ac.currentTime);
    if (typeof ac.createDynamicsCompressor === 'function') {
      var comp = ac.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-18, ac.currentTime);
      comp.knee.setValueAtTime(18, ac.currentTime);
      comp.ratio.setValueAtTime(6, ac.currentTime);
      comp.attack.setValueAtTime(0.003, ac.currentTime);
      comp.release.setValueAtTime(0.12, ac.currentTime);
      gain.connect(comp);
      comp.connect(ac.destination);
    } else {
      gain.connect(ac.destination);
    }
    return gain;
  }

  function getNoiseBuffer(ac) {
    if (noiseBuf && noiseBuf.sampleRate === ac.sampleRate) return noiseBuf;
    var bufLen = Math.max(64, Math.floor(ac.sampleRate * 0.016));
    var buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    var ch = buf.getChannelData(0);
    for (var i = 0; i < bufLen; i++) {
      var env = Math.pow(1 - i / bufLen, 3);
      ch[i] = (Math.random() * 2 - 1) * env;
    }
    noiseBuf = buf;
    return noiseBuf;
  }

  function ensureContext() {
    if (!ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
        masterBus = buildMasterBus(ctx);
        getNoiseBuffer(ctx);
      } catch (e) {
        ctx = null;
        masterBus = null;
        return null;
      }
    }
    return ctx;
  }

  function flushPending() {
    if (!pendingQueue || !ctx || ctx.state !== 'running') return;
    var item = pendingQueue;
    pendingQueue = null;
    if (Date.now() - item.at <= 80 && !isBlocked()) {
      dispatchSound(item.kind, item.arg);
    }
  }

  function unlock() {
    unlocked = true;
    if (!enabled || reducedMotion) return;
    var ac = ensureContext();
    if (!ac) return;
    if (ac.state === 'suspended' && typeof ac.resume === 'function') {
      try {
        var p = ac.resume();
        if (p && typeof p.then === 'function') {
          p.then(flushPending).catch(function () {});
        }
      } catch (e) {}
    }
  }

  ['pointerdown', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, unlock, { passive: true });
  });

  function canTrigger(kind, cooldownMs) {
    if (isBlocked() || !unlocked) return false;
    if (activeVoices >= MAX_VOICES) return false;
    var nowMs = Date.now();
    if (nowMs - lastAnyAt < GLOBAL_GATE_MS) return false;
    if (nowMs - (lastByKind[kind] || 0) < cooldownMs) return false;
    return true;
  }

  function markTriggered(kind) {
    var nowMs = Date.now();
    lastAnyAt = nowMs;
    lastByKind[kind] = nowMs;
  }

  function trackVoice(node, fallbackMs) {
    activeVoices += 1;
    var done = false;
    var release = function () {
      if (done) return;
      done = true;
      activeVoices = Math.max(0, activeVoices - 1);
    };
    if (node) node.onended = release;
    setTimeout(release, (fallbackMs || 120) + 40);
  }

  function runWithContext(kind, cooldownMs, arg) {
    if (!canTrigger(kind, cooldownMs)) return;
    var ac = ensureContext();
    if (!ac || !masterBus) return;
    if (ac.state === 'suspended' && typeof ac.resume === 'function') {
      pendingQueue = { kind: kind, arg: arg, at: Date.now() };
      try {
        var p = ac.resume();
        if (p && typeof p.then === 'function') {
          p.then(flushPending).catch(function () {});
        }
      } catch (e) {}
      return;
    }
    if (ac.state !== 'running') return;
    dispatchSound(kind, arg);
  }

  /* 1. tick: 16 ms (1 ms A / 15 ms D cúbica), ruido cacheado BP 1050 Hz Q=3.2 + LP 1950 Hz, ganancia 0.032 */
  function synthTick(ac) {
    var now = ac.currentTime;
    var src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);

    var bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1050, now);
    bp.Q.setValueAtTime(3.2, now);

    var lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1950, now);

    var gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.001);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

    src.connect(bp);
    bp.connect(lp);
    lp.connect(gain);
    gain.connect(masterBus);

    trackVoice(src, 30);
    src.start(now);
    src.stop(now + 0.018);
  }

  /* 2. click: 26 ms (3 ms A / 23 ms D exp), triangle 320->120 Hz + LP 1500 Hz, ganancia 0.050 */
  function synthClick(ac) {
    var now = ac.currentTime;
    var osc = ac.createOscillator();
    var lp = ac.createBiquadFilter();
    var gain = ac.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.023);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1500, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.050, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(masterBus);

    trackVoice(osc, 40);
    osc.start(now);
    osc.stop(now + 0.028);
  }

  /* 3. open: 58 ms (8 ms A / 36 ms D / 14 ms R), triangle 170->240 Hz + LP 980 Hz, ganancia 0.045 */
  function synthOpen(ac) {
    var now = ac.currentTime;
    var osc = ac.createOscillator();
    var lp = ac.createBiquadFilter();
    var gain = ac.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.044);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(980, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.012, now + 0.044);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.058);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(masterBus);

    trackVoice(osc, 75);
    osc.start(now);
    osc.stop(now + 0.062);
  }

  /* 4. station: 82 ms (10 ms A / 48 ms D / 24 ms R), sine [246.94, 293.66, 329.63, 392.00] (+1.2%) + LP 1200 Hz */
  var STATION_NOTES = [246.94, 293.66, 329.63, 392.00];
  function synthStation(ac, idx) {
    var now = ac.currentTime;
    var freq = STATION_NOTES[Math.abs(idx || 0) % STATION_NOTES.length];
    var osc = ac.createOscillator();
    var lp = ac.createBiquadFilter();
    var gain = ac.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.012, now + 0.058);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1200, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.038, now + 0.010);
    gain.gain.exponentialRampToValueAtTime(0.008, now + 0.058);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.082);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(masterBus);

    trackVoice(osc, 100);
    osc.start(now);
    osc.stop(now + 0.086);
  }

  /* 5. hoverRustle: 26 ms (4 ms A / 22 ms D), ruido suave tipo papel/vellum BP 780-1120 Hz + LP 1750 Hz */
  function synthHoverRustle(ac) {
    var now = ac.currentTime;
    var src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);

    var bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    var centerFreq = 860 + (Math.random() * 240 - 120);
    bp.frequency.setValueAtTime(centerFreq, now);
    bp.Q.setValueAtTime(2.3, now);

    var lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1750, now);

    var gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.026, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);

    src.connect(bp);
    bp.connect(lp);
    lp.connect(gain);
    gain.connect(masterBus);

    trackVoice(src, 42);
    src.start(now);
    src.stop(now + 0.028);
  }

  function dispatchSound(kind, arg) {
    if (!ctx || !masterBus || ctx.state !== 'running') return;
    markTriggered(kind);
    if (kind === 'tick') synthTick(ctx);
    else if (kind === 'click') synthClick(ctx);
    else if (kind === 'open') synthOpen(ctx);
    else if (kind === 'station') synthStation(ctx, arg);
    else if (kind === 'rustle') synthHoverRustle(ctx);
  }

  function tick() { runWithContext('tick', 75); }
  function click() { runWithContext('click', 50); }
  function open() { runWithContext('open', 180); }
  function station(idx) { runWithContext('station', 450, idx); }
  function hoverRustle() { runWithContext('rustle', 95); }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(next) {
    enabled = !!next;
    try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (e) {}
    if (enabled) {
      unlocked = true;
      ensureContext();
      lastAnyAt = 0;
      lastByKind.click = 0;
      click();
    }
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function setMasterGain(val) {
    var n = Math.max(0, Math.min(1, Number(val)));
    if (isNaN(n)) return masterLevel;
    masterLevel = n;
    if (masterBus && ctx) {
      try { masterBus.gain.setValueAtTime(masterLevel, ctx.currentTime); } catch (e) {}
    }
    return masterLevel;
  }

  window.POSMO_AUDIO = {
    click: click,
    tick: tick,
    station: station,
    open: open,
    hoverRustle: hoverRustle,
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    setMasterGain: setMasterGain,
    toggle: toggle,
    unlock: unlock
  };
})();
