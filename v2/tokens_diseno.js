/* ============================================================================
   POSMODERNECES — Capa de Design Tokens Vivos v2.0 (05_WEB/v2/tokens_diseno.js)
   Motor semántico Tanda 3 (Global + Overrides por sección) + puente seguro de
   Studio (tokens, navegación, anotador y edición directa de textos en vivo).
   100% offline (file:///) · Cero controles internos fuera de Studio.
   ============================================================================ */
window.POSMO_TOKENS = {
  "version": "2.0",
  "updatedAt": "2027-01-02",
  "preset": "bw",
  "colors": {
    "bg": "#FFFFFF",
    "band": "#FAF9F6",
    "card": "#FFFFFF",
    "cardAlt": "#F1F0EB",
    "cardDark": "#121211",
    "cardDarkFg": "#FFFFFF",
    "text": "#121211",
    "muted": "#52524D",
    "border": "#121211",
    "accent": "#121211",
    "accentFg": "#FFFFFF",
    "stateBg": "#121211",
    "stateFg": "#FFFFFF",
    "s2Bg": "#121211",
    "s2Fg": "#FFFFFF",
    "bone": "#FAF9F6",
    "ink": "#121211",
    "vermilion": "#FF3B00",
    "violet": "#6B2BFF",
    "cobalt": "#1D4ED8",
    "green": "#00A859",
    "yellow": "#F5DF2E",
    "accentMode": "bw",
    "nosotrosS2": "dark"
  },
  "sections": {
    "scroll": {},
    "obras": {},
    "voces": {},
    "ahora": {},
    "nosotros": {}
  },
  "photo": {
    "mode": "obras-color",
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

window.POSMO_TOKENS_RUNTIME = function () {
  'use strict';

  var T3_STYLE_ID = 'posmo-t3-live';
  var SECTIONS = ['scroll', 'obras', 'voces', 'ahora', 'nosotros'];
  var ROLE_KEYS = ['bg', 'band', 'card', 'cardAlt', 'cardDark', 'cardDarkFg', 'text', 'muted', 'border', 'accent', 'accentFg', 'stateBg', 'stateFg', 's2Bg', 's2Fg'];
  var headObs = null;

  function isVeryDarkHex(hex) {
    var h = String(hex || '#121211').replace('#', '').trim();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (h.length !== 6) return true;
    var r = parseInt(h.slice(0, 2), 16) / 255;
    var g = parseInt(h.slice(2, 4), 16) / 255;
    var b = parseInt(h.slice(4, 6), 16) / 255;
    if (isNaN(r) || isNaN(g) || isNaN(b)) return true;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 0.14;
  }

  function hexToRgba(hex, alpha) {
    var h = String(hex || '#121211').replace('#', '').trim();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (h.length !== 6) return 'rgba(18, 18, 17, ' + alpha + ')';
    var r = parseInt(h.slice(0, 2), 16);
    var g = parseInt(h.slice(2, 4), 16);
    var b = parseInt(h.slice(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return 'rgba(18, 18, 17, ' + alpha + ')';
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function normalizeColors(c) {
    var src = c || {};
    return {
      bg: src.bg || '#FFFFFF',
      band: src.band || src.bone || '#FAF9F6',
      card: src.card || src.bg || '#FFFFFF',
      cardAlt: src.cardAlt || '#F1F0EB',
      cardDark: src.cardDark || src.ink || '#121211',
      cardDarkFg: src.cardDarkFg || '#FFFFFF',
      text: src.text || src.ink || '#121211',
      muted: src.muted || '#52524D',
      border: src.border || src.text || src.ink || '#121211',
      accent: src.accent || src.text || src.ink || '#121211',
      accentFg: src.accentFg || '#FFFFFF',
      stateBg: src.stateBg || src.accent || src.text || '#121211',
      stateFg: src.stateFg || src.accentFg || '#FFFFFF',
      s2Bg: src.s2Bg || (src.nosotrosS2 === 'cobalt' ? (src.cobalt || '#1D4ED8') : '#121211'),
      s2Fg: src.s2Fg || '#FFFFFF'
    };
  }

  function varsBlock(col) {
    return [
      '--t3-bg:' + col.bg + ';',
      '--t3-bg-t:' + hexToRgba(col.bg, 0.94) + ';',
      '--t3-band:' + col.band + ';',
      '--t3-card:' + col.card + ';',
      '--t3-card-alt:' + col.cardAlt + ';',
      '--t3-card-dark:' + col.cardDark + ';',
      '--t3-card-dark-fg:' + col.cardDarkFg + ';',
      '--t3-text:' + col.text + ';',
      '--t3-muted:' + col.muted + ';',
      '--t3-border:' + col.border + ';',
      '--t3-border-soft:' + hexToRgba(col.border, 0.24) + ';',
      '--t3-border-subtle:' + hexToRgba(col.border, 0.14) + ';',
      '--t3-dot:' + hexToRgba(col.border, 0.15) + ';',
      '--t3-wm:' + hexToRgba(col.text, 0.07) + ';',
      '--t3-wm-sub:' + hexToRgba(col.text, 0.32) + ';',
      '--t3-accent:' + col.accent + ';',
      '--t3-accent-fg:' + col.accentFg + ';',
      '--t3-state-bg:' + col.stateBg + ';',
      '--t3-state-fg:' + col.stateFg + ';',
      '--t3-s2-bg:' + col.s2Bg + ';',
      '--t3-s2-fg:' + col.s2Fg + ';',
      '--t3-s2-muted:' + hexToRgba(col.s2Fg, 0.78) + ';',
      '--t3-s2-line:' + hexToRgba(col.s2Fg, 0.24) + ';',
      '--shell-bg:' + col.bg + ';',
      '--shell-bg-translucent:' + hexToRgba(col.bg, 0.94) + ';',
      '--shell-surface:' + col.band + ';',
      '--shell-ink:' + col.text + ';',
      '--shell-muted:' + col.muted + ';',
      '--shell-line:' + hexToRgba(col.border, 0.16) + ';',
      '--shell-line-strong:' + hexToRgba(col.border, 0.36) + ';',
      '--shell-inv-bg:' + col.stateBg + ';',
      '--shell-inv-fg:' + col.stateFg + ';',
      '--shell-accent:' + col.accent + ';',
      '--accent-live:' + col.accent + ';',
      '--accent-live-fg:' + col.accentFg + ';'
    ].join('');
  }

  function buildT3Css(t) {
    var base = normalizeColors(t.colors);
    var secs = (t && t.sections) || {};
    var css = [':root{' + varsBlock(base) + '}'];

    SECTIONS.forEach(function (sec) {
      var ov = secs[sec];
      if (!ov || typeof ov !== 'object') return;
      var hasAny = false;
      var merged = Object.assign({}, base);
      ROLE_KEYS.forEach(function (k) {
        if (ov[k]) {
          merged[k] = ov[k];
          hasAny = true;
        }
      });
      if (hasAny) {
        css.push('body[data-section="' + sec + '"]{' + varsBlock(merged) + '}');
      }
    });

    var introEyeFill = isVeryDarkHex(base.accent) ? '#FAF9F6' : 'var(--t3-accent)';

    css.push([
      'html,body{background:var(--t3-bg);color:var(--t3-text);}',
      '.v2-brand-btn,.v2-nav-bar,.v2-collab-cluster,.v2-topbar-utils,.v2-mobile-tools{background:var(--t3-bg-t);color:var(--t3-text);border-color:var(--t3-border);}',
      '.v2-brand-btn.is-active,.v2-brand-btn:hover,.v2-nav-item.is-active,.v2-collab-cluster:hover,.v2-util-btn:hover{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      '.v2-brand-btn circle{fill:var(--t3-accent);}',
      '.intro-mark circle{fill:' + introEyeFill + ';}',
      '.v2-brand-btn.is-active circle,.v2-brand-btn:hover circle{fill:var(--t3-state-fg);}',
      /* SCROLL */
      '.scr-shell{background-color:var(--t3-band);background-image:radial-gradient(var(--t3-dot) 1px,transparent 1px);}',
      '.scr-wm-word{color:var(--t3-wm);}',
      '.scr-wm-sub{color:var(--t3-wm-sub);}',
      '.scr-card{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.scr-card.is-bone{background:var(--t3-card-alt);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.scr-card.is-dark{background:var(--t3-card-dark);color:var(--t3-card-dark-fg);border-color:var(--t3-card-dark);}',
      '.scr-card.is-ahora{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-accent);}',
      '.scr-card:hover,.scr-card.is-focus{border-color:var(--t3-accent);}',
      '.scr-card.is-ahora:hover{background:var(--t3-accent);color:var(--t3-accent-fg);border-color:var(--t3-accent);}',
      '.scr-hud{background:var(--t3-bg-t);color:var(--t3-text);border-top-color:var(--t3-border);}',
      '.scr-hud-left,.scr-hud-label{color:var(--t3-muted);}',
      '.scr-hud-btn{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.scr-hud-btn:hover,.scr-hud-btn.is-active{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      '.scr-zoom-group{background:var(--t3-card);border-color:var(--t3-border-soft);}',
      '.scr-mobile{background:var(--t3-bg);color:var(--t3-text);}',
      /* OBRAS */
      '.sec-obr-root{color:var(--t3-text);}',
      '.sec-obr-head{border-bottom-color:var(--t3-border-subtle);}',
      '.sec-obr-title,.sec-obr-masonry-title,.sec-obr-m-title,.sec-obr-card-dato,.sec-obr-latest-kicker{color:var(--t3-text);}',
      '.sec-obr-spirit,.sec-obr-m-meta,.sec-obr-m-sub{color:var(--t3-muted);}',
      '.sec-obr-open-link{color:var(--t3-accent);}',
      '.sec-obr-filter-btn{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.sec-obr-filter-btn:hover{border-color:var(--t3-border);}',
      '.sec-obr-filter-btn.is-active{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      '.sec-obr-m-card,.sec-obr-card{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border);}',
      '.sec-obr-m-card:hover{border-color:var(--t3-accent);}',
      '.sec-obr-latest{background:var(--t3-band);color:var(--t3-text);border-color:var(--t3-border);}',
      '.sec-obr-ctrl-btn:hover,.sec-obr-ctrl-btn.is-active{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      /* VOCES */
      '.voc-bw-root{color:var(--t3-text);}',
      '.voc-bw-head{border-bottom-color:var(--t3-border-subtle);}',
      '.voc-bw-title{color:var(--t3-text);}',
      '.voc-bw-lead{color:var(--t3-muted);}',
      '.voc-bw-fbtn{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.voc-bw-fbtn:hover,.voc-bw-fbtn.is-active{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      '.voc-bw-card{background:var(--t3-card-alt);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.voc-bw-card.is-paper{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.voc-bw-card.is-contrast{background:var(--t3-card-dark);color:var(--t3-card-dark-fg);border-color:var(--t3-card-dark);}',
      '.voc-bw-card:hover,.voc-bw-card:focus-visible,.voc-bw-card.is-pair-focus{background:var(--t3-accent);color:var(--t3-accent-fg);border-color:var(--t3-accent);}',
      '.voc-bw-sumate-bar{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border);}',
      '.voc-bw-sumate-bar:hover{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      /* AHORA */
      '.sec-aho-root{color:var(--t3-text);}',
      '.sec-aho-head,.sec-aho-month-kicker,.sec-aho-footer{border-color:var(--t3-border-subtle);}',
      '.sec-aho-title,.sec-aho-river{color:var(--t3-text);}',
      '.sec-aho-lead,.sec-aho-inspector,.sec-aho-mbtn{color:var(--t3-muted);}',
      '.sec-aho-mbtn.is-active{color:var(--t3-text);border-left-color:var(--t3-accent);}',
      '@media (max-width:900px){.sec-aho-mbtn.is-active{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}}',
      '.sec-aho-maqueta-note{background:var(--t3-band);border-left-color:var(--t3-accent);color:var(--t3-muted);}',
      '.sec-aho-filter,.sec-aho-rail-btn{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border-soft);}',
      '.sec-aho-filter:hover,.sec-aho-filter.is-active,.sec-aho-rail-btn:hover{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      '.sec-aho-hook{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border);}',
      '.sec-aho-hook:hover,.sec-aho-hook:focus-visible{background:var(--t3-accent);color:var(--t3-accent-fg);border-color:var(--t3-accent);}',
      '.sec-aho-preview{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border);}',
      '.sec-aho-prev-stamp{background:var(--t3-accent);color:var(--t3-accent-fg);}',
      '.sec-aho-submit-btn{background:var(--t3-card);color:var(--t3-text);border-color:var(--t3-border);}',
      '.sec-aho-submit-btn:hover,.sec-aho-submit-btn[aria-expanded="true"]{background:var(--t3-state-bg);color:var(--t3-state-fg);}',
      '.sec-aho-submit-panel{background:var(--t3-band);border-color:var(--t3-border);color:var(--t3-text);}',
      /* EQUIPO (NOSOTROS) */
      '.sec-nos-root,.sec-nos-s1{background:var(--t3-bg);color:var(--t3-text);--nos-accent:var(--t3-text);}',
      '.sec-nos-hero-h1,.sec-nos-p-block,.sec-nos-q-text{color:var(--t3-text);}',
      '.sec-nos-photo-frame{background:var(--t3-band);}',
      '.sec-nos-photo-curtain,.sec-nos-s1 .rw-mask{background:var(--t3-accent);}',
      '.sec-nos-s2{background:var(--t3-s2-bg);color:var(--t3-s2-fg);--nos-accent:var(--t3-s2-bg);--nos-accent-fg:var(--t3-s2-fg);--nos-accent-muted:var(--t3-s2-muted);--nos-accent-line:var(--t3-s2-line);}',
      '.sec-nos-s2 .sec-nos-s2-h2,.sec-nos-s2 .sec-nos-via-name,.sec-nos-s2 .sec-nos-c-val,.sec-nos-s2 .sec-nos-policy-summary{color:var(--t3-s2-fg);}',
      '.sec-nos-s2 .sec-nos-s2-sub,.sec-nos-s2 .sec-nos-via-desc,.sec-nos-s2 .sec-nos-via-num,.sec-nos-s2 .sec-nos-c-label,.sec-nos-s2 .sec-nos-footbar{color:var(--t3-s2-muted);}',
      '.sec-nos-s2 .sec-nos-rect-btn{background:var(--t3-s2-fg);color:var(--t3-s2-bg);border-color:var(--t3-s2-fg);}',
      '.sec-nos-s2 .sec-nos-rect-btn.is-ghost{background:transparent;color:var(--t3-s2-fg);border-color:var(--t3-s2-line);}',
      'body[data-section="nosotros"].nos-contrast-dark{--shell-bg:var(--t3-s2-bg);--shell-bg-translucent:var(--t3-s2-bg);--shell-ink:var(--t3-s2-fg);--shell-muted:var(--t3-s2-muted);--shell-inv-bg:var(--t3-s2-fg);--shell-inv-fg:var(--t3-s2-bg);}',
      /* MODALES FULLSCREEN */
      '.v2-modal,.v2-modal.is-fullscreen .v2-modal-top,.v2-obra-fs-info{background:var(--t3-bg);color:var(--t3-text);border-color:var(--t3-border);}',
      '.v2-obra-fs-media{background:var(--t3-band);border-right-color:var(--t3-border);}',
      '.v2-btn-primary{background:var(--t3-state-bg);color:var(--t3-state-fg);border-color:var(--t3-state-bg);}',
      '.v2-ahora-bar-real{background:var(--t3-accent);}'
    ].join('\n'));

    return css.join('\n');
  }

  function ensureT3StyleTag() {
    var el = document.getElementById(T3_STYLE_ID);
    if (!el) {
      el = document.createElement('style');
      el.id = T3_STYLE_ID;
      document.head.appendChild(el);
    } else if (document.head.lastElementChild !== el) {
      document.head.appendChild(el);
    }
    if (!headObs && typeof MutationObserver === 'function') {
      headObs = new MutationObserver(function () {
        var s = document.getElementById(T3_STYLE_ID);
        if (s && document.head.lastElementChild !== s) {
          document.head.appendChild(s);
        }
      });
      headObs.observe(document.head, { childList: true });
    }
    return el;
  }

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
    if (c.band || c.bone) st.setProperty('--bone', c.band || c.bone);
    if (c.text || c.ink) st.setProperty('--ink', c.text || c.ink);
    if (c.muted) st.setProperty('--muted', c.muted);
    if (c.vermilion) st.setProperty('--vermilion', c.vermilion);
    if (c.violet) st.setProperty('--violet', c.violet);
    if (c.cobalt) st.setProperty('--cobalt', c.cobalt);
    if (c.green) st.setProperty('--green', c.green);
    if (c.yellow) st.setProperty('--yellow', c.yellow);

    root.setAttribute('data-accent-mode', c.accentMode || 'bw');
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

    var tag = ensureT3StyleTag();
    tag.textContent = buildT3Css(t);
  }

  window.POSMO_APPLY_TOKENS = applyTokens;
  applyTokens(window.POSMO_TOKENS);

  /* Puente seguro EXCLUSIVO dentro de studio_posmoderneces.html (nunca activo en web pública) */
  if (window.self !== window.top) {
    var annotateMode = false;
    var editTextMode = false;
    var hoverBox = null;
    var activeEditEl = null;

    function ensureHoverBox() {
      if (hoverBox) return hoverBox;
      hoverBox = document.createElement('div');
      hoverBox.style.cssText = 'position:fixed;pointer-events:none;z-index:9998;border:2px solid #FF3B00;background:rgba(255,59,0,0.08);display:none;transition:left 80ms ease,top 80ms ease,width 80ms ease,height 80ms ease;';
      document.body.appendChild(hoverBox);
      return hoverBox;
    }

    function ensureEditCss(on) {
      var id = 'posmo-studio-edit-css';
      var el = document.getElementById(id);
      if (!on) {
        if (el) el.remove();
        document.documentElement.classList.remove('studio-edit-text-on');
        return;
      }
      document.documentElement.classList.add('studio-edit-text-on');
      if (!el) {
        el = document.createElement('style');
        el.id = id;
        el.textContent = [
          'html.studio-edit-text-on [data-edit-path]{cursor:text !important;transition:outline-color 120ms ease,background-color 120ms ease;}',
          'html.studio-edit-text-on [data-edit-path]:hover{outline:1.5px dashed #1D4ED8;outline-offset:3px;}',
          'html.studio-edit-text-on [data-edit-path][contenteditable="true"]{outline:2px solid #1D4ED8;outline-offset:3px;background:rgba(29,78,216,0.08);}',
          'html.studio-edit-text-on .rw-visual{display:none !important;}',
          'html.studio-edit-text-on [data-edit-path] .sr-only{position:static !important;width:auto !important;height:auto !important;clip:auto !important;white-space:normal !important;overflow:visible !important;}'
        ].join('\n');
        document.head.appendChild(el);
      }
    }

    function applyDataPath(data, path, val) {
      if (!data || !path) return;
      var parts = String(path).split('.');
      if (parts[0] === 'meta' && parts[1] === 'ui' && parts[2]) {
        data.meta = data.meta || {};
        data.meta.ui = data.meta.ui || {};
        data.meta.ui[parts[2]] = val;
        return;
      }
      if (parts[0] === 'items' && parts[1] && Array.isArray(data.items)) {
        var it = data.items.find(function (x) { return x.id === parts[1]; });
        if (!it) return;
        if (parts.length === 3) { it[parts[2]] = val; return; }
        if (parts.length === 4 && Array.isArray(it[parts[2]])) { it[parts[2]][Number(parts[3])] = val; return; }
        if (parts.length === 5 && Array.isArray(it[parts[2]]) && it[parts[2]][Number(parts[3])]) {
          it[parts[2]][Number(parts[3])][parts[4]] = val;
          return;
        }
      }
      if (parts[0] === 'vocesCarrusel' && parts[1] && parts[2] && Array.isArray(data.vocesCarrusel)) {
        var v = data.vocesCarrusel.find(function (x) { return x.id === parts[1]; });
        if (v) v[parts[2]] = val;
        return;
      }
      if (parts[0] === 'ahoraMuro' && parts[1] && parts[2] && Array.isArray(data.ahoraMuro)) {
        for (var i = 0; i < data.ahoraMuro.length; i++) {
          var tits = data.ahoraMuro[i].titulares || [];
          var hit = tits.find(function (t) { return t.id === parts[1]; });
          if (hit) { hit[parts[2]] = val; return; }
        }
      }
    }

    function commitInlineEdit(el) {
      if (!el || !el.isContentEditable) return;
      var path = el.getAttribute('data-edit-path');
      var isMulti = el.getAttribute('data-edit-multiline') === '1';
      var rawVal = isMulti
        ? (el.innerText || '').trim()
        : (el.textContent || '').replace(/\s+/g, ' ').trim();
      el.removeAttribute('contenteditable');
      el.setAttribute('data-raw-text', rawVal);
      if (activeEditEl === el) activeEditEl = null;
      if (!path) return;
      applyDataPath(window.POSMODERNECES_WEB, path, rawVal);
      document.querySelectorAll('[data-edit-path="' + path + '"]').forEach(function (other) {
        if (other !== el) other.textContent = rawVal;
      });
      window.parent.postMessage({
        type: 'POSMO_STUDIO_TEXT_EDITED',
        path: path,
        value: rawVal,
        section: document.body.getAttribute('data-section') || 'scroll'
      }, '*');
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
      if (annotateMode) {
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
        return;
      }
      if (editTextMode) {
        var editable = e.target && e.target.closest ? e.target.closest('[data-edit-path]') : null;
        if (editable) {
          e.preventDefault();
          e.stopPropagation();
          if (activeEditEl && activeEditEl !== editable) commitInlineEdit(activeEditEl);
          if (editable.querySelector('.rw-visual')) {
            var cleanTxt = editable.getAttribute('data-raw-text') || (editable.querySelector('.sr-only') ? editable.querySelector('.sr-only').textContent : editable.textContent);
            editable.textContent = (cleanTxt || '').trim();
          }
          editable.setAttribute('contenteditable', 'true');
          editable.focus();
          activeEditEl = editable;
        }
      }
    }, true);

    window.addEventListener('blur', function (e) {
      if (editTextMode && e.target && e.target.getAttribute && e.target.getAttribute('data-edit-path')) {
        commitInlineEdit(e.target);
      }
    }, true);

    window.addEventListener('keydown', function (e) {
      if (!editTextMode || !activeEditEl) return;
      var isMulti = activeEditEl.getAttribute('data-edit-multiline') === '1';
      if (e.key === 'Escape') {
        e.preventDefault();
        activeEditEl.blur();
      } else if (e.key === 'Enter' && (!isMulti || e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        commitInlineEdit(activeEditEl);
      }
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
        if (annotateMode) { editTextMode = false; ensureEditCss(false); }
        if (!annotateMode && hoverBox) hoverBox.style.display = 'none';
      } else if (msg.type === 'POSMO_STUDIO_EDIT_TEXT') {
        editTextMode = !!msg.enabled;
        if (editTextMode) { annotateMode = false; if (hoverBox) hoverBox.style.display = 'none'; }
        else if (activeEditEl) commitInlineEdit(activeEditEl);
        ensureEditCss(editTextMode);
      } else if (msg.type === 'POSMO_STUDIO_RELOAD_DATA' && msg.data) {
        window.POSMODERNECES_WEB = msg.data;
        if (window.POSMO_V2) {
          var sec = document.body.getAttribute('data-section') || 'scroll';
          window.POSMO_V2.go(sec, { force: true, immediate: true });
        }
      }
    });
  }
};
window.POSMO_TOKENS_RUNTIME();
