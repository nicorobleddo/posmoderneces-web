/* ============================================================================
   POSMODERNECES — Capa de Design Tokens Vivos (05_WEB/v2/tokens_diseno.js)
   Separa los parámetros gráficos, cromáticos y de interacción del código
   estructural. Compatible 100% offline (file:///) y editable en vivo desde
   studio_posmoderneces.html (postMessage) o publicado vía GitHub API.
   ============================================================================ */
window.POSMO_TOKENS = {
  "version": "1.0",
  "updatedAt": "2026-12-27",
  "colors": {
    "bg": "#FFFFFF",
    "bone": "#FAF9F6",
    "ink": "#121211",
    "muted": "#52524D",
    "vermilion": "#FF3B00",
    "violet": "#6B2BFF",
    "cobalt": "#1D4ED8",
    "green": "#00A859",
    "yellow": "#F5DF2E",
    "accentMode": "bw",
    "nosotrosS2": "dark"
  },
  "photo": {
    "mode": "bw",
    "contrast": 1.08
  },
  "typography": {
    "bodySize": 14.5,
    "titleScale": 1.0
  },
  "shape": {
    "radius": 0
  },
  "motion": {
    "cadCursor": true
  },
  "audio": {
    "masterGain": 0.85
  }
};

(function () {
  'use strict';

  var ACCENT_MAP = {
    bw:        { bg: '#121211', fg: '#FFFFFF', eye: 'currentColor' },
    vermilion: { bg: '#FF3B00', fg: '#121211', eye: '#FF3B00' },
    cobalt:    { bg: '#1D4ED8', fg: '#FFFFFF', eye: '#1D4ED8' },
    violet:    { bg: '#6B2BFF', fg: '#FFFFFF', eye: '#6B2BFF' },
    green:     { bg: '#00A859', fg: '#121211', eye: '#00A859' },
    yellow:    { bg: '#F5DF2E', fg: '#121211', eye: '#121211' }
  };

  function applyTokens(cfg) {
    var t = cfg || window.POSMO_TOKENS;
    if (!t || typeof t !== 'object') return;
    window.POSMO_TOKENS = t;

    var root = document.documentElement;
    var st = root.style;
    var c = t.colors || {};
    var p = t.photo || {};
    var ty = t.typography || {};
    var sh = t.shape || {};
    var mo = t.motion || {};
    var au = t.audio || {};

    if (c.bg) st.setProperty('--bg', c.bg);
    if (c.bone) st.setProperty('--bone', c.bone);
    if (c.ink) st.setProperty('--ink', c.ink);
    if (c.muted) st.setProperty('--muted', c.muted);
    if (c.vermilion) st.setProperty('--vermilion', c.vermilion);
    if (c.violet) st.setProperty('--violet', c.violet);
    if (c.cobalt) st.setProperty('--cobalt', c.cobalt);
    if (c.green) st.setProperty('--green', c.green);
    if (c.yellow) st.setProperty('--yellow', c.yellow);

    var accKey = c.accentMode && ACCENT_MAP[c.accentMode] ? c.accentMode : 'bw';
    var acc = ACCENT_MAP[accKey];
    var customAccentBg = accKey === 'bw' ? (c.ink || '#121211') : (c[accKey] || acc.bg);
    st.setProperty('--accent-live', customAccentBg);
    st.setProperty('--accent-live-fg', acc.fg);
    st.setProperty('--jano-eye-live', accKey === 'bw' ? 'currentColor' : (c[accKey] || acc.eye));

    root.setAttribute('data-accent-mode', accKey);
    root.setAttribute('data-nos-s2', c.nosotrosS2 === 'cobalt' ? 'cobalt' : 'dark');
    root.setAttribute('data-photo-mode', p.mode || 'bw');
    st.setProperty('--photo-contrast', String(Number(p.contrast) || 1.08));

    if (typeof ty.bodySize === 'number') {
      st.setProperty('--text-body', ty.bodySize.toFixed(1) + 'px');
    }
    if (typeof ty.titleScale === 'number') {
      st.setProperty('--title-scale', String(ty.titleScale));
    }
    if (typeof sh.radius === 'number') {
      st.setProperty('--radius', sh.radius + 'px');
      st.setProperty('--radius-sm', Math.max(0, sh.radius - 2) + 'px');
    }

    root.setAttribute('data-cad-cursor', mo.cadCursor === false ? '0' : '1');
    if (mo.cadCursor === false) {
      root.classList.remove('cad-cursor-on');
    }

    if (typeof au.masterGain === 'number' && window.POSMO_AUDIO && typeof window.POSMO_AUDIO.setMasterGain === 'function') {
      window.POSMO_AUDIO.setMasterGain(au.masterGain);
    }
  }

  window.POSMO_APPLY_TOKENS = applyTokens;
  applyTokens(window.POSMO_TOKENS);

  /* Puente seguro solo cuando la web corre dentro de studio_posmoderneces.html */
  if (window.self !== window.top) {
    var annotateMode = false;
    var hoverBox = null;

    function ensureHoverBox() {
      if (hoverBox) return hoverBox;
      hoverBox = document.createElement('div');
      hoverBox.style.cssText = 'position:fixed;pointer-events:none;z-index:9998;border:2px solid #FF3B00;background:rgba(255,59,0,0.08);display:none;transition:left 80ms ease,top 80ms ease,width 80ms ease,height 80ms ease;';
      document.body.appendChild(hoverBox);
      return hoverBox;
    }

    function describeEl(el) {
      if (!el) return { selector: 'body', text: '' };
      var tag = el.tagName ? el.tagName.toLowerCase() : 'div';
      var id = el.id ? '#' + el.id : '';
      var cls = (el.className && typeof el.className === 'string')
        ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
        : '';
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90);
      return { selector: tag + id + cls, text: txt };
    }

    window.addEventListener('pointermove', function (e) {
      if (!annotateMode) return;
      var target = document.elementFromPoint(e.clientX, e.clientY);
      if (!target || target === document.body || target === document.documentElement) return;
      var box = ensureHoverBox();
      var r = target.getBoundingClientRect();
      box.style.display = 'block';
      box.style.left = r.left + 'px';
      box.style.top = r.top + 'px';
      box.style.width = r.width + 'px';
      box.style.height = r.height + 'px';
    }, true);

    window.addEventListener('click', function (e) {
      if (!annotateMode) return;
      e.preventDefault();
      e.stopPropagation();
      var target = document.elementFromPoint(e.clientX, e.clientY);
      var info = describeEl(target);
      var sec = document.body.getAttribute('data-section') || 'scroll';
      window.parent.postMessage({
        type: 'POSMO_STUDIO_PICKED',
        section: sec,
        selector: info.selector,
        excerpt: info.text
      }, '*');
    }, true);

    window.addEventListener('message', function (ev) {
      var msg = ev && ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'POSMO_STUDIO_TOKENS' && msg.tokens) {
        applyTokens(msg.tokens);
      } else if (msg.type === 'POSMO_STUDIO_NAV' && msg.section && window.POSMO_V2) {
        window.POSMO_V2.go(msg.section);
      } else if (msg.type === 'POSMO_STUDIO_ANNOTATE') {
        annotateMode = !!msg.enabled;
        if (!annotateMode && hoverBox) hoverBox.style.display = 'none';
      } else if (msg.type === 'POSMO_STUDIO_RELOAD_DATA' && msg.data) {
        window.POSMODERNECES_WEB = msg.data;
        if (window.POSMO_V2) {
          var sec = document.body.getAttribute('data-section') || 'scroll';
          window.POSMO_V2.go(sec, { force: true, immediate: true });
        }
      }
    });
  }
})();
