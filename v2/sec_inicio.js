/* ============================================================================
   POSMODERNECES — Web v2 Modular · Sección SCROLL (05_WEB/v2/sec_inicio.js)
   Tanda 1 cerrada + Tanda 2 (Física 2D, rAF bajo demanda, parallax GPU y audio):
   - Máquina de estados idle | drag | inertia | glide con setPointerCapture,
     inercia 0.91 (60 Hz), rebote rubber-band en límites (0.22, máx. 48 px) y
     rAF dormido en reposo (0% CPU sin movimiento).
   - 15 piezas autogeneradas desde datos_web.js (Obras + Voces + Ahora, sin
     Tesis pausada), con marca MAQUETA transparente y coordenadas despegadas de
     islas flotantes, marca SCROLL y HUD inferior.
   - Focus-pan por teclado (Tab) con área segura, vuelo Azar 560ms expo.out y
     filtros HUD GPU (tabindex="-1" en tarjetas atenuadas).
   - Móvil (< 768px): feed editorial fluido contenido a 390px sin overflow.
   Registro: window.POSMO_V2.registerSection('scroll', { render, mount, unmount })
   ============================================================================ */
(function () {
  'use strict';

  var STYLE_ID = 'v2-style-scroll-bw';
  var WORLD_W = 2560;
  var WORLD_H = 1660;
  var cleanupFns = [];

  function esc(str) {
    if (window.POSMO_V2 && typeof window.POSMO_V2.escapeHtml === 'function') {
      return window.POSMO_V2.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function audio(fn) {
    if (window.POSMO_AUDIO && typeof window.POSMO_AUDIO[fn] === 'function') {
      window.POSMO_AUDIO[fn]();
    }
  }

  function isReduced() {
    if (window.POSMO_V2 && typeof window.POSMO_V2.isReducedMotion === 'function') {
      return window.POSMO_V2.isReducedMotion();
    }
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function cleanMaquetaQuote(raw) {
    return String(raw || '').replace(/^\s*\[Maqueta\s+UX\]\s*/i, '').trim();
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '/* === SEC SCROLL v2.2 · BLANCO Y NEGRO · MESA ESPACIAL 2D === */',
      '.scr-shell {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 100vh;',
      '  overflow: hidden;',
      '  background-color: #FAF9F6;',
      '  background-image: radial-gradient(rgba(18, 18, 17, 0.14) 1px, transparent 1px);',
      '  background-size: 28px 28px;',
      '  cursor: grab;',
      '  user-select: none;',
      '  touch-action: none;',
      '}',
      '.scr-shell.is-dragging {',
      '  cursor: grabbing;',
      '}',

      '.scr-watermark {',
      '  position: absolute;',
      '  inset: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  justify-content: center;',
      '  pointer-events: none;',
      '  z-index: 1;',
      '  will-change: transform;',
      '}',
      '.scr-wm-word {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(58px, 10.2vw, 158px);',
      '  line-height: 0.9;',
      '  letter-spacing: -0.04em;',
      '  color: rgba(18, 18, 17, 0.068);',
      '  text-transform: uppercase;',
      '  white-space: nowrap;',
      '}',
      '.scr-wm-sub {',
      '  margin-top: 12px;',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.28em;',
      '  text-transform: uppercase;',
      '  color: rgba(18, 18, 17, 0.3);',
      '}',

      '.scr-world {',
      '  position: absolute;',
      '  top: 0;',
      '  left: 0;',
      '  width: ' + WORLD_W + 'px;',
      '  height: ' + WORLD_H + 'px;',
      '  transform-origin: 0 0;',
      '  z-index: 2;',
      '  will-change: transform;',
      '}',

      '.scr-card {',
      '  position: absolute;',
      '  display: flex;',
      '  flex-direction: column;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  padding: 12px 14px;',
      '  border: 1px solid rgba(18, 18, 17, 0.22);',
      '  border-radius: 0;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  text-align: left;',
      '  cursor: pointer;',
      '  min-width: 0;',
      '  overflow: hidden;',
      '  box-shadow: 0 10px 28px -18px rgba(18, 18, 17, 0.28);',
      '  transition: border-color 150ms var(--ease-out), opacity 220ms var(--ease-out), background-color 150ms var(--ease-out), color 150ms var(--ease-out), box-shadow 220ms var(--ease-out), transform 220ms var(--ease-out);',
      '}',
      '.scr-card.is-bone {',
      '  background: #F1F0EB;',
      '  border-color: rgba(18, 18, 17, 0.14);',
      '}',
      '.scr-card.is-dark {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  border-color: #121211;',
      '}',
      '.scr-card.is-ahora {',
      '  background: #FFFFFF;',
      '  border: 1.5px solid #121211;',
      '}',
      '.scr-card:hover,',
      '.scr-card.is-focus {',
      '  border-color: #121211;',
      '  box-shadow: 0 22px 42px -18px rgba(18, 18, 17, 0.42);',
      '  z-index: 20;',
      '}',
      '.scr-card.is-ahora:hover {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '}',
      '.scr-card.is-dim {',
      '  opacity: 0.14;',
      '  pointer-events: none;',
      '}',

      '.scr-card-top {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  font-size: 9.5px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.08em;',
      '  text-transform: uppercase;',
      '  opacity: 0.65;',
      '  min-width: 0;',
      '}',
      '.scr-card-top span {',
      '  overflow: hidden;',
      '  text-overflow: ellipsis;',
      '  white-space: nowrap;',
      '}',
      '.scr-card-photo {',
      '  width: 100%;',
      '  overflow: hidden;',
      '  background: #E2E1DA;',
      '}',
      '.scr-card-photo img {',
      '  display: block;',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  color: transparent;',
      '  font-size: 0;',
      '  filter: grayscale(100%) contrast(1.08);',
      '  pointer-events: none;',
      '}',
      '.scr-card-title {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: 18px;',
      '  line-height: 1.06;',
      '  letter-spacing: -0.024em;',
      '}',
      '.scr-card-title.is-lg {',
      '  font-size: 24px;',
      '  line-height: 1.01;',
      '  letter-spacing: -0.03em;',
      '}',
      '.scr-card-hook {',
      '  font-family: var(--font-sans);',
      '  font-weight: 600;',
      '  font-size: 16px;',
      '  line-height: 1.28;',
      '  letter-spacing: -0.015em;',
      '}',
      '.scr-card-quote {',
      '  font-family: var(--font-display);',
      '  font-weight: 700;',
      '  font-size: 17px;',
      '  line-height: 1.16;',
      '  letter-spacing: -0.02em;',
      '}',
      '.scr-card-foot {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  min-width: 0;',
      '  padding-top: 8px;',
      '  border-top: 1px solid rgba(128, 128, 120, 0.24);',
      '  font-size: 11px;',
      '}',
      '.scr-card-meta {',
      '  min-width: 0;',
      '  flex: 1 1 auto;',
      '  opacity: 0.72;',
      '  white-space: nowrap;',
      '  overflow: hidden;',
      '  text-overflow: ellipsis;',
      '}',
      '.scr-card-open {',
      '  font-weight: 600;',
      '  white-space: nowrap;',
      '  flex-shrink: 0;',
      '}',
      '.scr-who-row {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 7px;',
      '  min-width: 0;',
      '  flex: 1 1 auto;',
      '  overflow: hidden;',
      '}',
      '.scr-who-av {',
      '  width: 22px;',
      '  height: 22px;',
      '  flex-shrink: 0;',
      '  overflow: hidden;',
      '  border: 1px solid currentColor;',
      '  background: #E2E1DA;',
      '}',
      '.scr-who-av img {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  filter: grayscale(100%) contrast(1.08);',
      '  display: block;',
      '  color: transparent;',
      '  font-size: 0;',
      '}',

      '.scr-drag-badge {',
      '  position: fixed;',
      '  top: 0;',
      '  left: 0;',
      '  z-index: 35;',
      '  pointer-events: none;',
      '  padding: 4px 9px;',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  font-size: 9.5px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.1em;',
      '  text-transform: uppercase;',
      '  opacity: 0;',
      '  will-change: transform, opacity;',
      '  transition: opacity 120ms var(--ease-out);',
      '}',
      '.scr-drag-badge.is-visible {',
      '  opacity: 1;',
      '}',

      '.scr-hud {',
      '  position: absolute;',
      '  left: 0;',
      '  right: 0;',
      '  bottom: 0;',
      '  height: 38px;',
      '  z-index: 30;',
      '  background: rgba(255, 255, 255, 0.96);',
      '  backdrop-filter: blur(8px);',
      '  border-top: 1px solid #121211;',
      '  display: grid;',
      '  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);',
      '  align-items: center;',
      '  gap: 12px;',
      '  padding: 0 20px;',
      '  font-size: 10.5px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.06em;',
      '  text-transform: uppercase;',
      '  color: #121211;',
      '  font-variant-numeric: tabular-nums;',
      '}',
      '.scr-hud-left {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 12px;',
      '  color: #52524D;',
      '  white-space: nowrap;',
      '  overflow: hidden;',
      '}',
      '.scr-hud-center {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  white-space: nowrap;',
      '}',
      '.scr-key {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  width: 18px;',
      '  height: 18px;',
      '  border: 1px solid rgba(18, 18, 17, 0.32);',
      '  font-size: 10px;',
      '  line-height: 1;',
      '}',
      '.scr-hud-btn {',
      '  appearance: none;',
      '  border: 1px solid rgba(18, 18, 17, 0.34);',
      '  border-radius: 0;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  font-family: var(--font-sans);',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.06em;',
      '  text-transform: uppercase;',
      '  padding: 3px 8px;',
      '  cursor: pointer;',
      '  transition: background-color 130ms var(--ease-out), color 130ms var(--ease-out), border-color 130ms var(--ease-out);',
      '}',
      '.scr-hud-btn:hover,',
      '.scr-hud-btn.is-active {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  border-color: #121211;',
      '}',
      '.scr-hud-right {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: flex-end;',
      '  gap: 5px;',
      '}',
      '.scr-hud-label {',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.08em;',
      '  text-transform: uppercase;',
      '  color: #52524D;',
      '  margin-right: 4px;',
      '  white-space: nowrap;',
      '}',
      '.scr-zoom-group {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  border: 1px solid rgba(18, 18, 17, 0.34);',
      '  background: #FFFFFF;',
      '}',
      '.scr-zoom-group .scr-hud-btn {',
      '  border: none;',
      '  padding: 3px 7px;',
      '}',
      '.scr-zoom-group .scr-hud-btn + .scr-hud-btn {',
      '  border-left: 1px solid rgba(18, 18, 17, 0.18);',
      '}',

      '.scr-mobile {',
      '  display: none;',
      '}',
      '.scr-mob-toggle-btn {',
      '  display: none;',
      '}',
      '@media (max-width: 980px) {',
      '  .scr-hud-hint { display: none; }',
      '}',
      '@media (max-width: 767px) {',
      '  .scr-shell {',
      '    display: block;',
      '    height: 100dvh;',
      '    min-height: 100vh;',
      '  }',
      '  .scr-shell.is-list-mode {',
      '    display: none;',
      '  }',
      '  .scr-drag-badge { display: none; }',
      '  .scr-wm-word { font-size: clamp(36px, 11.5vw, 56px); }',
      '  .scr-wm-sub { font-size: 9.5px; letter-spacing: 0.2em; }',
      '  .scr-hud {',
      '    height: auto;',
      '    display: flex;',
      '    flex-direction: column;',
      '    align-items: stretch;',
      '    gap: 6px;',
      '    padding: 8px 10px calc(8px + env(safe-area-inset-bottom, 0px));',
      '  }',
      '  .scr-hud-left { display: none; }',
      '  .scr-hud-center {',
      '    justify-content: space-between;',
      '    width: 100%;',
      '  }',
      '  .scr-hud-right {',
      '    justify-content: flex-start;',
      '    overflow-x: auto;',
      '    scrollbar-width: none;',
      '    width: 100%;',
      '  }',
      '  .scr-hud-right::-webkit-scrollbar { display: none; }',
      '  .scr-mob-toggle-btn { display: inline-flex; }',
      '  .scr-mobile {',
      '    display: none;',
      '    width: 100%;',
      '    max-width: 100vw;',
      '    overflow-x: hidden;',
      '    padding: calc(var(--topbar-h) + 16px) 12px 56px;',
      '    background: #FFFFFF;',
      '  }',
      '  .scr-mobile.is-list-mode {',
      '    display: block;',
      '  }',
      '  .scr-mob-head {',
      '    display: flex;',
      '    flex-direction: column;',
      '    gap: 10px;',
      '    padding-bottom: 14px;',
      '    margin-bottom: 18px;',
      '    border-bottom: 1px solid rgba(18, 18, 17, 0.16);',
      '  }',
      '  .scr-mob-head-row {',
      '    display: flex;',
      '    align-items: center;',
      '    justify-content: space-between;',
      '    gap: 10px;',
      '  }',
      '  .scr-mob-title {',
      '    font-family: var(--font-display);',
      '    font-weight: 800;',
      '    font-size: 28px;',
      '    line-height: 0.96;',
      '    letter-spacing: -0.03em;',
      '  }',
      '  .scr-mob-filters {',
      '    display: flex;',
      '    flex-wrap: wrap;',
      '    gap: 6px;',
      '  }',
      '  .scr-mob-list {',
      '    display: flex;',
      '    flex-direction: column;',
      '    gap: 14px;',
      '    min-width: 0;',
      '  }',
      '  .scr-mob-list .scr-card {',
      '    position: static;',
      '    width: 100% !important;',
      '    max-width: 100%;',
      '    min-width: 0;',
      '    left: auto !important;',
      '    top: auto !important;',
      '    box-shadow: none;',
      '  }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildCardsData(data) {
    var items = data && Array.isArray(data.items) ? data.items : [];
    var faces = data && Array.isArray(data.vocesCarrusel) ? data.vocesCarrusel : [];
    var muro = data && Array.isArray(data.ahoraMuro) ? data.ahoraMuro : [];

    var byId = function (id) {
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === id) return items[i];
      }
      return null;
    };

    var flatAhora = [];
    muro.forEach(function (m) {
      if (m && Array.isArray(m.titulares)) {
        m.titulares.forEach(function (t) { flatAhora.push(t); });
      }
    });

    var photoOf = function (it) {
      if (!it || !Array.isArray(it.slides)) return null;
      for (var i = 0; i < it.slides.length; i++) {
        if (it.slides[i].tipo === 'foto') return it.slides[i].src;
      }
      return null;
    };

    /* 15 piezas con encuadre inicial despegado de las islas superiores, marca SCROLL y HUD inferior */
    var specs = [
      /* ZONA CENTRAL (aterrizaje 1440×900 · centro en 1280, 860) */
      { kind: 'obra', id: 'obra-01-chacarita-ph', x: 730, y: 505, w: 300, photoH: 210, core: true, depth: 0.98 },
      { kind: 'voz-hero', id: 'voces-001-jacubovich', x: 1110, y: 505, w: 340, photoH: 155, core: true, depth: 1.02 },
      { kind: 'ahora', obj: flatAhora[0], x: 1515, y: 525, w: 295, core: true, depth: 1.00 },
      { kind: 'voz-dark', face: faces[4], x: 1115, y: 885, w: 295, core: true, depth: 1.02 },
      { kind: 'obra', id: 'obra-03-villacrespo-866', x: 1485, y: 745, w: 315, photoH: 175, core: true, depth: 0.98 },
      { kind: 'voz-quote', face: faces[0], x: 730, y: 905, w: 315, core: true, depth: 1.02 },
      { kind: 'ahora', obj: flatAhora[1], x: 1495, y: 1125, w: 300, core: false, depth: 1.00 },

      /* ANILLO EXTERIOR (360°) */
      { kind: 'obra', id: 'obra-02-tigre-madera', x: 330, y: 570, w: 330, photoH: 195, core: false, depth: 0.98 },
      { kind: 'voz-bim', id: 'voces-002-bim-remoto', x: 325, y: 980, w: 340, core: false, depth: 1.02 },
      { kind: 'ahora', obj: flatAhora[6], x: 740, y: 245, w: 315, core: false, depth: 1.00 },
      { kind: 'voz-face', face: faces[1], x: 1135, y: 105, w: 300, photoH: 145, core: false, depth: 0.98 },
      { kind: 'obra', id: 'obra-04-barracas-galpon', x: 1890, y: 450, w: 330, photoH: 190, core: false, depth: 0.98 },
      { kind: 'voz-face', face: faces[2], x: 1895, y: 810, w: 295, photoH: 145, core: false, depth: 0.98 },
      { kind: 'ahora', obj: flatAhora[7], x: 1095, y: 1245, w: 315, core: false, depth: 1.00 },
      { kind: 'voz-quote', face: faces[5], x: 1875, y: 1215, w: 310, core: false, depth: 1.02 }
    ];

    var out = [];
    specs.forEach(function (sp) {
      if (sp.kind === 'obra') {
        var it = byId(sp.id);
        if (!it) return;
        var mTag = it.estado === 'maqueta' ? ' · MAQUETA' : '';
        out.push({
          id: it.id, cat: 'obras', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: '',
          html:
            '<div class="scr-card-top"><span>OBRA · ' + esc(it.num || '') + mTag + '</span><span>' + esc(it.eje || '') + '</span></div>' +
            '<div class="scr-card-photo" style="height:' + sp.photoH + 'px;"><img src="' + esc(photoOf(it) || '') + '" alt="' + esc(it.titulo) + '" referrerpolicy="no-referrer" onerror="this.style.opacity=\'0\'" /></div>' +
            '<div class="scr-card-title">' + esc(it.titulo) + '</div>' +
            '<div class="scr-card-foot"><span class="scr-card-meta">' + esc(it.subtitulo || '') + '</span><span class="scr-card-open">Ficha &rarr;</span></div>'
        });
      } else if (sp.kind === 'voz-hero') {
        var vh = byId(sp.id);
        if (!vh) return;
        out.push({
          id: vh.id, cat: 'voces', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: 'is-bone',
          html:
            '<div class="scr-card-top"><span>VOCES · #001 · MAQUETA</span><span>VÍNCULO AJOA</span></div>' +
            '<div class="scr-card-photo" style="height:' + sp.photoH + 'px;"><img src="' + esc(photoOf(vh) || '') + '" alt="Ariel Jacubovich" referrerpolicy="no-referrer" onerror="this.style.opacity=\'0\'" /></div>' +
            '<div class="scr-card-title is-lg">Ariel Jacubovich · Agenda #001</div>' +
            '<div class="scr-card-foot"><span class="scr-card-meta">Mesa Abierta · 5 actos</span><span class="scr-card-open">Entrevista &rarr;</span></div>'
        });
      } else if (sp.kind === 'voz-bim') {
        var vb = byId(sp.id);
        if (!vb) return;
        out.push({
          id: vb.id, cat: 'voces', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: 'is-bone',
          html:
            '<div class="scr-card-top"><span>VOCES · TEXTO · MAQUETA</span><span>REMOTO BIM</span></div>' +
            '<div class="scr-card-title is-lg">Exportar planos sin pisar obra.</div>' +
            '<div class="scr-card-foot"><span class="scr-card-meta">Números de proceso</span><span class="scr-card-open">Leer texto &rarr;</span></div>'
        });
      } else if (sp.kind === 'voz-dark' && sp.face) {
        var fd = sp.face;
        out.push({
          id: fd.id, cat: 'voces', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: 'is-dark',
          html:
            '<div class="scr-card-top"><span>VOCES · PREGUNTA 02</span><span>MAQUETA</span></div>' +
            '<div class="scr-card-quote">' + esc(cleanMaquetaQuote(fd.cita)) + '</div>' +
            '<div class="scr-card-foot">' +
              '<span class="scr-who-row"><span class="scr-who-av"><img src="' + esc(fd.foto) + '" alt="' + esc(fd.nombre) + '" referrerpolicy="no-referrer" onerror="this.style.opacity=\'0\'" /></span><span class="scr-card-meta">' + esc(fd.nombre) + '</span></span>' +
              '<span class="scr-card-open">Leer &rarr;</span>' +
            '</div>'
        });
      } else if (sp.kind === 'voz-quote' && sp.face) {
        var fq = sp.face;
        out.push({
          id: fq.id, cat: 'voces', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: 'is-bone',
          html:
            '<div class="scr-card-top"><span>VOCES · ' + esc(fq.nombre) + '</span><span>MAQUETA</span></div>' +
            '<div class="scr-card-quote">' + esc(cleanMaquetaQuote(fq.cita)) + '</div>' +
            '<div class="scr-card-foot">' +
              '<span class="scr-who-row"><span class="scr-who-av"><img src="' + esc(fq.foto) + '" alt="' + esc(fq.nombre) + '" referrerpolicy="no-referrer" onerror="this.style.opacity=\'0\'" /></span><span class="scr-card-meta">' + esc(fq.rol) + '</span></span>' +
              '<span class="scr-card-open">Entrevista &rarr;</span>' +
            '</div>'
        });
      } else if (sp.kind === 'voz-face' && sp.face) {
        var ff = sp.face;
        out.push({
          id: ff.id, cat: 'voces', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: 'is-bone',
          html:
            '<div class="scr-card-top"><span>VOCES · ' + esc(ff.nombre) + '</span><span>MAQUETA</span></div>' +
            '<div class="scr-card-photo" style="height:' + sp.photoH + 'px;"><img src="' + esc(ff.foto) + '" alt="' + esc(ff.nombre) + '" referrerpolicy="no-referrer" onerror="this.style.opacity=\'0\'" /></div>' +
            '<div class="scr-card-hook">' + esc(cleanMaquetaQuote(ff.cita)) + '</div>' +
            '<div class="scr-card-foot"><span class="scr-card-meta">' + esc(ff.rol) + '</span><span class="scr-card-open">Leer &rarr;</span></div>'
        });
      } else if (sp.kind === 'ahora' && sp.obj) {
        var ah = sp.obj;
        var aTag = (ah.estado || 'maqueta') === 'maqueta' ? ' · MAQUETA' : '';
        out.push({
          id: ah.id, cat: 'ahora', x: sp.x, y: sp.y, w: sp.w, core: sp.core, depth: sp.depth, cls: 'is-ahora',
          html:
            '<div class="scr-card-top"><span>AHORA · ' + esc(String(ah.fecha || '').slice(0, 5)) + aTag + '</span><span>' + esc(ah.etiqueta || ah.eje) + '</span></div>' +
            '<div class="scr-card-hook">' + esc(ah.titulo) + '</div>' +
            '<div class="scr-card-foot"><span class="scr-card-meta">' + esc(ah.eje) + '</span><span class="scr-card-open">Nota &rarr;</span></div>'
        });
      }
    });

    return out;
  }

  function render(container, data) {
    injectStyles();
    var cards = buildCardsData(data);

    var worldCardsHtml = cards.map(function (c) {
      return (
        '<button type="button" class="scr-card ' + c.cls + '" ' +
          'data-scr-id="' + esc(c.id) + '" ' +
          'data-scr-cat="' + esc(c.cat) + '" ' +
          'data-scr-core="' + (c.core ? '1' : '0') + '" ' +
          'data-scr-depth="' + String(c.depth || 1) + '" ' +
          'data-cx="' + (c.x + c.w / 2) + '" ' +
          'data-cy="' + (c.y + 130) + '" ' +
          'style="left:' + c.x + 'px;top:' + c.y + 'px;width:' + c.w + 'px;">' +
          c.html +
        '</button>'
      );
    }).join('');

    var mobCardsHtml = cards.map(function (c) {
      return (
        '<button type="button" class="scr-card ' + c.cls + '" data-scr-id="' + esc(c.id) + '" data-scr-cat="' + esc(c.cat) + '">' +
          c.html +
        '</button>'
      );
    }).join('');

    var wmSub = (data && data.meta && data.meta.ui && data.meta.ui.scrollWatermarkSub) || 'ARCHIVO EN CONSTRUCCIÓN';
    return (
      '<section class="scr-shell" id="scrShell" aria-label="Mesa espacial Scroll POSMODERNECES">' +
        '<div class="scr-watermark" id="scrWatermark" aria-hidden="true">' +
          '<div class="scr-wm-word">POSMODERNECES</div>' +
          '<div class="scr-wm-sub" data-edit-path="meta.ui.scrollWatermarkSub">' + esc(wmSub) + '</div>' +
        '</div>' +

        '<div class="scr-world" id="scrWorld">' + worldCardsHtml + '</div>' +

        '<div class="scr-drag-badge" id="scrDragBadge" aria-hidden="true">ARRASTRAR</div>' +

        '<div class="scr-hud">' +
          '<div class="scr-hud-left">' +
            '<span>ARCHIVO · ' + cards.length + ' PIEZAS</span>' +
            '<span id="scrCoords">X +0 · Y +0</span>' +
          '</div>' +

          '<div class="scr-hud-center">' +
            '<span class="scr-hud-hint">Arrastrá · Rueda para zoom</span>' +
            '<div class="scr-zoom-group" role="group" aria-label="Control de zoom">' +
              '<button type="button" class="scr-hud-btn" id="scrZoomOut" aria-label="Alejar">&minus;</button>' +
              '<button type="button" class="scr-hud-btn" id="scrZoomReset" title="Restablecer zoom">100%</button>' +
              '<button type="button" class="scr-hud-btn" id="scrZoomIn" aria-label="Acercar">+</button>' +
            '</div>' +
            '<button type="button" class="scr-hud-btn" id="scrCenterBtn">Centrar</button>' +
            '<button type="button" class="scr-hud-btn scr-mob-toggle-btn" id="scrListModeBtn">Lista</button>' +
          '</div>' +

          '<div class="scr-hud-right" role="group" aria-label="Filtros del archivo espacial">' +
            '<span class="scr-hud-label">Filtros:</span>' +
            '<button type="button" class="scr-hud-btn is-active" data-scr-filter="todo" aria-pressed="true">Todo</button>' +
            '<button type="button" class="scr-hud-btn" data-scr-filter="obras" aria-pressed="false">Obras</button>' +
            '<button type="button" class="scr-hud-btn" data-scr-filter="voces" aria-pressed="false">Voces</button>' +
            '<button type="button" class="scr-hud-btn" data-scr-filter="ahora" aria-pressed="false">Ahora</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="scr-mobile" id="scrMobile" aria-label="Archivo Scroll móvil">' +
        '<div class="scr-mob-head">' +
          '<div class="scr-mob-head-row">' +
            '<h1 class="scr-mob-title">POSMODERNECES</h1>' +
            '<button type="button" class="scr-hud-btn is-active" id="scrMapModeBtn">Mapa 2D</button>' +
          '</div>' +
          '<div class="scr-mob-filters" role="group" aria-label="Filtros del archivo">' +
            '<span class="scr-hud-label" style="align-self:center;">Filtros:</span>' +
            '<button type="button" class="scr-hud-btn is-active" data-scr-mfilter="todo" aria-pressed="true">Todo</button>' +
            '<button type="button" class="scr-hud-btn" data-scr-mfilter="obras" aria-pressed="false">Obras</button>' +
            '<button type="button" class="scr-hud-btn" data-scr-mfilter="voces" aria-pressed="false">Voces</button>' +
            '<button type="button" class="scr-hud-btn" data-scr-mfilter="ahora" aria-pressed="false">Ahora</button>' +
          '</div>' +
        '</div>' +
        '<div class="scr-mob-list">' + mobCardsHtml + '</div>' +
      '</section>'
    );
  }

  function mount(container) {
    unmount();

    var shell = container.querySelector('#scrShell');
    var world = container.querySelector('#scrWorld');
    var wm = container.querySelector('#scrWatermark');
    var coordsEl = container.querySelector('#scrCoords');
    var badge = container.querySelector('#scrDragBadge');

    /* Eventos móvil */
    var mobRoot = container.querySelector('#scrMobile');
    if (mobRoot) {
      mobRoot.querySelectorAll('[data-scr-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-scr-id');
          if (id && window.POSMO_V2) window.POSMO_V2.openModal(id, 0);
        });
      });
      var mFilterBtns = Array.prototype.slice.call(mobRoot.querySelectorAll('[data-scr-mfilter]'));
      var mCards = Array.prototype.slice.call(mobRoot.querySelectorAll('.scr-mob-list .scr-card'));
      mFilterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          audio('click');
          var f = btn.getAttribute('data-scr-mfilter');
          mFilterBtns.forEach(function (b) {
            var act = b === btn;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-pressed', String(act));
          });
          mCards.forEach(function (c) {
            c.style.display = (f === 'todo' || c.getAttribute('data-scr-cat') === f) ? '' : 'none';
          });
        });
      });
    }

    if (!shell || !world) return;

    var gsap = window.gsap;
    var worldCards = Array.prototype.slice.call(world.querySelectorAll('.scr-card'));
    var depthCards = worldCards.map(function (el) {
      return {
        el: el,
        factor: (parseFloat(el.getAttribute('data-scr-depth')) || 1) - 1
      };
    });

    var MIN_ZOOM = 0.45;
    var MAX_ZOOM = 1.45;
    var defaultZoom = window.innerWidth < 768 ? 0.62 : 1;
    var zoomResetBtn = shell.querySelector('#scrZoomReset');
    var zoomOutBtn = shell.querySelector('#scrZoomOut');
    var zoomInBtn = shell.querySelector('#scrZoomIn');
    var listModeBtn = shell.querySelector('#scrListModeBtn');
    var mapModeBtn = mobRoot ? mobRoot.querySelector('#scrMapModeBtn') : null;
    if (listModeBtn && mobRoot) {
      listModeBtn.addEventListener('click', function () {
        audio('click');
        shell.classList.add('is-list-mode');
        mobRoot.classList.add('is-list-mode');
      });
    }
    if (mapModeBtn && mobRoot) {
      mapModeBtn.addEventListener('click', function () {
        audio('click');
        shell.classList.remove('is-list-mode');
        mobRoot.classList.remove('is-list-mode');
        applyTransforms();
      });
    }

    function getBounds(z) {
      var zoom = typeof z === 'number' ? z : curZoom;
      var rect = shell.getBoundingClientRect();
      var w = rect.width || window.innerWidth;
      var h = rect.height || window.innerHeight;
      var sw = WORLD_W * zoom;
      var sh = WORLD_H * zoom;
      var minX = Math.min(140, w - sw - 140);
      var maxX = Math.max(140, w - sw + 140);
      if (sw < w - 120) {
        var cx = Math.round((w - sw) / 2);
        minX = cx - 160;
        maxX = cx + 160;
      }
      var minY = Math.min(120, h - sh - 140);
      var maxY = Math.max(120, h - sh + 120);
      if (sh < h - 120) {
        var cy = Math.round((h - sh) / 2);
        minY = cy - 140;
        maxY = cy + 140;
      }
      return { w: w, h: h, minX: minX, maxX: maxX, minY: minY, maxY: maxY };
    }

    function getCenterPos(z) {
      var zoom = typeof z === 'number' ? z : 1;
      var b = getBounds(zoom);
      return {
        x: Math.round(b.w / 2 - 1280 * zoom),
        y: Math.round(b.h / 2 - 845 * zoom)
      };
    }

    function clampPos(x, y, z) {
      var b = getBounds(z);
      return {
        x: Math.max(b.minX, Math.min(b.maxX, x)),
        y: Math.max(b.minY, Math.min(b.maxY, y))
      };
    }

    function rubberClamp(x, y, z) {
      var b = getBounds(z);
      var rx = x;
      var ry = y;
      var hitEdge = false;
      if (x < b.minX) {
        rx = b.minX - Math.min(48, (b.minX - x) * 0.22);
        hitEdge = true;
      } else if (x > b.maxX) {
        rx = b.maxX + Math.min(48, (x - b.maxX) * 0.22);
        hitEdge = true;
      }
      if (y < b.minY) {
        ry = b.minY - Math.min(48, (b.minY - y) * 0.22);
        hitEdge = true;
      } else if (y > b.maxY) {
        ry = b.maxY + Math.min(48, (y - b.maxY) * 0.22);
        hitEdge = true;
      }
      return { x: rx, y: ry, hitEdge: hitEdge };
    }

    var curZoom = defaultZoom;
    var targetZoom = defaultZoom;
    var start = getCenterPos(defaultZoom);
    var curX = start.x;
    var curY = start.y;
    var targetX = start.x;
    var targetY = start.y;
    var vx = 0;
    var vy = 0;
    var mode = 'idle'; // 'idle' | 'drag' | 'inertia' | 'glide'
    var glideTween = null;
    var rafId = 0;
    var lastFrameTs = 0;
    var movedDist = 0;
    var downX = 0;
    var downY = 0;
    var originX = 0;
    var originY = 0;
    var activePointerId = null;
    var activePointers = new Map();
    var pinchStartDist = 0;
    var pinchStartZoom = defaultZoom;
    var samples = [];

    /* Badge cursor rAF independiente */
    var badgeRaf = 0;
    var badgeVisible = false;
    var badgeTx = 0;
    var badgeTy = 0;
    var badgeCx = 0;
    var badgeCy = 0;

    function stopBadgeRaf() {
      if (badgeRaf) { cancelAnimationFrame(badgeRaf); badgeRaf = 0; }
    }

    function badgeTick() {
      badgeCx += (badgeTx - badgeCx) * 0.25;
      badgeCy += (badgeTy - badgeCy) * 0.25;
      if (badge) {
        badge.style.transform = 'translate3d(' + badgeCx.toFixed(1) + 'px, ' + badgeCy.toFixed(1) + 'px, 0)';
      }
      if (badgeVisible && (Math.abs(badgeTx - badgeCx) > 0.3 || Math.abs(badgeTy - badgeCy) > 0.3)) {
        badgeRaf = requestAnimationFrame(badgeTick);
      } else {
        badgeRaf = 0;
      }
    }

    function applyTransforms() {
      world.style.transform = 'translate3d(' + curX.toFixed(1) + 'px, ' + curY.toFixed(1) + 'px, 0) scale(' + curZoom.toFixed(4) + ')';
      var centerCur = getCenterPos(curZoom);
      var relX = curX - centerCur.x;
      var relY = curY - centerCur.y;
      if (wm) {
        var wmScale = 0.88 + curZoom * 0.12;
        wm.style.transform = 'translate3d(' + (relX * 0.14).toFixed(1) + 'px, ' + (relY * 0.14).toFixed(1) + 'px, 0) scale(' + wmScale.toFixed(4) + ')';
      }
      if (!isReduced()) {
        for (var i = 0; i < depthCards.length; i++) {
          var dc = depthCards[i];
          if (dc.factor === 0) continue;
          if (dc.el.classList.contains('is-dim')) continue;
          dc.el.style.transform = 'translate3d(' + (relX * dc.factor).toFixed(1) + 'px, ' + (relY * dc.factor).toFixed(1) + 'px, 0)';
        }
      }
      if (coordsEl) {
        var dx = Math.round(centerCur.x - curX);
        var dy = Math.round(centerCur.y - curY);
        coordsEl.textContent = 'X ' + (dx >= 0 ? '+' : '') + dx + ' · Y ' + (dy >= 0 ? '+' : '') + dy;
      }
      if (zoomResetBtn) {
        zoomResetBtn.textContent = Math.round(curZoom * 100) + '%';
      }
    }

    function stopLoop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      lastFrameTs = 0;
    }

    function stopGlide() {
      if (glideTween) { try { glideTween.kill(); } catch (e) {} glideTween = null; }
    }

    function wakeLoop() {
      if (shell.classList.contains('is-list-mode')) return;
      var modalOpen = document.getElementById('v2ModalBg') && document.getElementById('v2ModalBg').classList.contains('open');
      if (modalOpen) return;
      if (isReduced()) {
        curX = targetX;
        curY = targetY;
        curZoom = targetZoom;
        vx = 0; vy = 0;
        mode = 'idle';
        applyTransforms();
        return;
      }
      if (!rafId) {
        lastFrameTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    function glideTo(nx, ny, dur, easeName, onDone, nz) {
      stopLoop();
      stopGlide();
      vx = 0; vy = 0;
      var goalZoom = typeof nz === 'number' ? Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nz)) : targetZoom;
      var cl = clampPos(nx, ny, goalZoom);
      targetX = cl.x;
      targetY = cl.y;
      targetZoom = goalZoom;
      if (isReduced() || !gsap) {
        curX = cl.x;
        curY = cl.y;
        curZoom = goalZoom;
        mode = 'idle';
        applyTransforms();
        if (onDone) onDone();
        return;
      }
      mode = 'glide';
      var proxy = { x: curX, y: curY, z: curZoom };
      glideTween = gsap.to(proxy, {
        x: cl.x,
        y: cl.y,
        z: goalZoom,
        duration: dur || 0.34,
        ease: easeName || 'power3.out',
        onUpdate: function () {
          curX = proxy.x;
          curY = proxy.y;
          curZoom = proxy.z;
          applyTransforms();
        },
        onComplete: function () {
          curX = cl.x;
          curY = cl.y;
          curZoom = goalZoom;
          mode = 'idle';
          glideTween = null;
          applyTransforms();
          if (onDone) onDone();
        }
      });
    }

    function zoomAround(nextZoom, pivotX, pivotY) {
      var clampedZ = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
      if (Math.abs(clampedZ - targetZoom) < 0.002) return;
      var rect = shell.getBoundingClientRect();
      var px = typeof pivotX === 'number' ? (pivotX - rect.left) : rect.width / 2;
      var py = typeof pivotY === 'number' ? (pivotY - rect.top) : rect.height / 2;
      var worldX = (px - targetX) / targetZoom;
      var worldY = (py - targetY) / targetZoom;
      var nx = px - worldX * clampedZ;
      var ny = py - worldY * clampedZ;
      var cl = clampPos(nx, ny, clampedZ);
      targetZoom = clampedZ;
      targetX = cl.x;
      targetY = cl.y;
      stopGlide();
      mode = 'glide';
      wakeLoop();
    }

    function tick(now) {
      var modalOpen = document.getElementById('v2ModalBg') && document.getElementById('v2ModalBg').classList.contains('open');
      if (modalOpen || shell.classList.contains('is-list-mode')) {
        stopLoop();
        mode = 'idle';
        return;
      }
      var dt = lastFrameTs ? Math.min(48, Math.max(4, now - lastFrameTs)) : 16.67;
      lastFrameTs = now;

      if (mode === 'drag') {
        curX += (targetX - curX) * 0.38;
        curY += (targetY - curY) * 0.38;
        curZoom += (targetZoom - curZoom) * 0.25;
        applyTransforms();
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (mode === 'inertia') {
        var decay = Math.pow(0.91, dt / 16.67);
        vx *= decay;
        vy *= decay;
        var nextX = curX + vx * (dt / 16.67);
        var nextY = curY + vy * (dt / 16.67);
        var rc = rubberClamp(nextX, nextY, curZoom);
        curX = rc.x;
        curY = rc.y;
        targetX = curX;
        targetY = curY;
        applyTransforms();

        if (rc.hitEdge) {
          vx *= 0.4;
          vy *= 0.4;
        }
        if (Math.hypot(vx, vy) < 0.15) {
          vx = 0; vy = 0;
          var cl = clampPos(curX, curY, curZoom);
          if (Math.hypot(cl.x - curX, cl.y - curY) > 0.5) {
            audio('tick');
            glideTo(cl.x, cl.y, 0.34, 'power3.out');
          } else {
            curX = cl.x;
            curY = cl.y;
            targetX = cl.x;
            targetY = cl.y;
            mode = 'idle';
            applyTransforms();
            stopLoop();
          }
          return;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      /* Suavizado discreto para rueda / zoom / teclado */
      var alpha = 1 - Math.pow(1 - 0.18, dt / 16.67);
      curX += (targetX - curX) * alpha;
      curY += (targetY - curY) * alpha;
      curZoom += (targetZoom - curZoom) * alpha;
      var rem = Math.hypot(targetX - curX, targetY - curY);
      var remZ = Math.abs(targetZoom - curZoom);
      if (rem < 0.2 && remZ < 0.0008) {
        curX = targetX;
        curY = targetY;
        curZoom = targetZoom;
        applyTransforms();
        mode = 'idle';
        stopLoop();
        return;
      }
      applyTransforms();
      rafId = requestAnimationFrame(tick);
    }

    applyTransforms();

    /* Entrada con aceleración sincronizada tras el isologo Jano V3 */
    function runEntrance() {
      if (!shell.isConnected || isReduced() || !gsap) return;
      var zGoal = window.innerWidth < 768 ? 0.62 : 1;
      var z0 = zGoal * 0.88;
      var p0 = getCenterPos(z0);
      var p1 = getCenterPos(zGoal);
      curZoom = z0;
      curX = p0.x;
      curY = p0.y;
      targetZoom = zGoal;
      targetX = p1.x;
      targetY = p1.y;
      applyTransforms();
      glideTo(p1.x, p1.y, 0.52, 'expo.out', null, zGoal);

      var coreCards = worldCards.filter(function (c) { return c.getAttribute('data-scr-core') === '1'; });
      if (coreCards.length) {
        gsap.fromTo(coreCards,
          { opacity: 0.45, y: 12 },
          { opacity: 1, y: 0, duration: 0.38, stagger: 0.03, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
    if (window.POSMO_V2 && typeof window.POSMO_V2.onIntroReady === 'function') {
      window.POSMO_V2.onIntroReady(runEntrance);
    } else {
      runEntrance();
    }

    /* Arrastre 360° (mouse + touch 1 dedo) y pinch-to-zoom (touch 2 dedos) */
    var onPointerDown = function (e) {
      if (shell.classList.contains('is-list-mode')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('.scr-hud')) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 2) {
        var pts = Array.from(activePointers.values());
        pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        pinchStartZoom = targetZoom;
        mode = 'glide';
        return;
      }
      stopGlide();
      mode = 'drag';
      movedDist = 0;
      downX = e.clientX;
      downY = e.clientY;
      originX = curX;
      originY = curY;
      vx = 0; vy = 0;
      samples = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
      activePointerId = e.pointerId;
      if (!e.target.closest('.scr-card') && typeof shell.setPointerCapture === 'function') {
        try { shell.setPointerCapture(e.pointerId); } catch (err) {}
      }
      shell.classList.add('is-dragging');
      wakeLoop();
    };

    var onPointerMove = function (e) {
      if (activePointers.has(e.pointerId)) {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (activePointers.size === 2 && pinchStartDist > 0) {
        var pts = Array.from(activePointers.values());
        var dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        var midX = (pts[0].x + pts[1].x) / 2;
        var midY = (pts[0].y + pts[1].y) / 2;
        zoomAround(pinchStartZoom * (dist / pinchStartDist), midX, midY);
        return;
      }
      if (badge && window.innerWidth >= 768) {
        badgeTx = e.clientX + 14;
        badgeTy = e.clientY + 14;
        if (badgeVisible && !badgeRaf && !isReduced()) {
          badgeRaf = requestAnimationFrame(badgeTick);
        } else if (badgeVisible && isReduced()) {
          badge.style.transform = 'translate3d(' + badgeTx + 'px, ' + badgeTy + 'px, 0)';
        }
      }
      if (mode !== 'drag') return;
      var dx = e.clientX - downX;
      var dy = e.clientY - downY;
      movedDist = Math.max(movedDist, Math.hypot(dx, dy));
      var rc = rubberClamp(originX + dx, originY + dy);
      targetX = rc.x;
      targetY = rc.y;
      var now = performance.now();
      samples.push({ x: e.clientX, y: e.clientY, t: now });
      if (samples.length > 4) samples.shift();
      wakeLoop();
    };

    var endDrag = function (e) {
      if (e && activePointers.has(e.pointerId)) activePointers.delete(e.pointerId);
      if (activePointers.size < 2) pinchStartDist = 0;
      if (mode !== 'drag') return;
      shell.classList.remove('is-dragging');
      if (activePointerId !== null && typeof shell.releasePointerCapture === 'function') {
        try { shell.releasePointerCapture(activePointerId); } catch (err) {}
      }
      activePointerId = null;

      /* Calcular velocidad desde las últimas 3 muestras */
      if (samples.length >= 2 && !isReduced()) {
        var first = samples[0];
        var last = samples[samples.length - 1];
        var dt = Math.max(8, last.t - first.t);
        vx = Math.max(-42, Math.min(42, ((last.x - first.x) / dt) * 16.67));
        vy = Math.max(-42, Math.min(42, ((last.y - first.y) / dt) * 16.67));
      } else {
        vx = 0; vy = 0;
      }

      var cl = clampPos(curX, curY);
      var overEdge = Math.hypot(cl.x - curX, cl.y - curY) > 0.5;
      if (overEdge) {
        audio('tick');
        glideTo(cl.x, cl.y, 0.34, 'power3.out');
      } else if (Math.hypot(vx, vy) >= 0.45 && !isReduced()) {
        mode = 'inertia';
        wakeLoop();
      } else {
        mode = 'idle';
        stopLoop();
      }
    };

    var onPointerOver = function (e) {
      if (!badge || window.innerWidth < 768) return;
      var overCardOrHud = e.target && (e.target.closest('.scr-card') || e.target.closest('.scr-hud'));
      badgeVisible = !overCardOrHud;
      badge.classList.toggle('is-visible', badgeVisible);
      if (badgeVisible && !badgeRaf && !isReduced()) {
        badgeCx = badgeTx;
        badgeCy = badgeTy;
        badgeRaf = requestAnimationFrame(badgeTick);
      }
    };

    var onMouseLeave = function () {
      badgeVisible = false;
      stopBadgeRaf();
      if (badge) badge.classList.remove('is-visible');
    };

    /* Rueda del mouse / pinch -> Zoom al puntero; trackpad horizontal -> Pan */
    var onWheel = function (e) {
      if (window.innerWidth < 768) return;
      var modalOpen = document.getElementById('v2ModalBg') && document.getElementById('v2ModalBg').classList.contains('open');
      if (modalOpen) return;
      e.preventDefault();

      var isPinchOrMouseZoom = e.ctrlKey || (Math.abs(e.deltaX) < 1 && !e.shiftKey);
      if (isPinchOrMouseZoom) {
        var factor = Math.exp(-e.deltaY * 0.0014);
        zoomAround(targetZoom * factor, e.clientX, e.clientY);
        return;
      }

      stopGlide();
      mode = 'glide';
      var dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      var dy = e.shiftKey && !e.deltaX ? 0 : e.deltaY;
      var cl = clampPos(targetX - dx * 0.9, targetY - dy * 0.9, targetZoom);
      targetX = cl.x;
      targetY = cl.y;
      wakeLoop();
    };

    /* Flechas del teclado */
    var onKeyDown = function (e) {
      if (window.innerWidth < 768) return;
      var modalOpen = document.getElementById('v2ModalBg') && document.getElementById('v2ModalBg').classList.contains('open');
      if (modalOpen) return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      var step = 190;
      var nx = targetX;
      var ny = targetY;
      if (e.key === 'ArrowLeft') nx += step;
      else if (e.key === 'ArrowRight') nx -= step;
      else if (e.key === 'ArrowUp') ny += step;
      else if (e.key === 'ArrowDown') ny -= step;
      else return;
      e.preventDefault();
      stopGlide();
      mode = 'glide';
      var cl = clampPos(nx, ny);
      targetX = cl.x;
      targetY = cl.y;
      wakeLoop();
    };

    /* Focus-pan accesible por Tab: encuadra la tarjeta enfocada en área segura */
    var onFocusIn = function (e) {
      if (window.innerWidth < 768) return;
      var card = e.target && e.target.closest ? e.target.closest('.scr-card') : null;
      if (!card || card.classList.contains('is-dim') || !world.contains(card)) return;
      var b = getBounds(curZoom);
      var cx = (card.offsetLeft + card.offsetWidth / 2) * curZoom;
      var cy = (card.offsetTop + card.offsetHeight / 2) * curZoom;
      var safeTop = 80;
      var safeBottom = 68;
      var visX = cx + curX;
      var visY = cy + curY;
      if (visX < 120 || visX > b.w - 120 || visY < safeTop + 60 || visY > b.h - safeBottom - 60) {
        glideTo(b.w / 2 - cx, (b.h + safeTop - safeBottom) / 2 - cy, 0.32, 'power3.out');
      }
    };

    var onScrResize = function () {
      defaultZoom = window.innerWidth < 768 ? 0.62 : 1;
      var cl = clampPos(curX, curY, curZoom);
      curX = cl.x; curY = cl.y; targetX = cl.x; targetY = cl.y;
      applyTransforms();
    };
    window.addEventListener('resize', onScrResize);
    shell.addEventListener('pointerdown', onPointerDown);
    shell.addEventListener('pointerover', onPointerOver);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    shell.addEventListener('mouseleave', onMouseLeave);
    shell.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    world.addEventListener('focusin', onFocusIn);

    cleanupFns.push(function () {
      stopLoop();
      stopGlide();
      stopBadgeRaf();
      window.removeEventListener('resize', onScrResize);
      shell.removeEventListener('pointerdown', onPointerDown);
      shell.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      shell.removeEventListener('mouseleave', onMouseLeave);
      shell.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      world.removeEventListener('focusin', onFocusIn);
      if (gsap) gsap.killTweensOf(worldCards);
      if (gsap && wm) gsap.killTweensOf(wm);
    });

    /* Clic limpio en tarjetas del plano -> abre ficha fullscreen */
    worldCards.forEach(function (card) {
      card.addEventListener('click', function () {
        if (movedDist > 7) return;
        var id = card.getAttribute('data-scr-id');
        if (id && window.POSMO_V2) window.POSMO_V2.openModal(id, 0);
      });
    });

    /* Controles HUD: Zoom (- / 100% / +), Centrar, Azar y Filtros GPU */
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', function () {
        audio('click');
        zoomAround(targetZoom - 0.15);
      });
    }
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', function () {
        audio('click');
        zoomAround(targetZoom + 0.15);
      });
    }
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', function () {
        audio('click');
        var dz = window.innerWidth < 768 ? 0.62 : 1;
        var c = getCenterPos(dz);
        glideTo(c.x, c.y, 0.38, 'power3.out', null, dz);
      });
    }

    var centerBtn = shell.querySelector('#scrCenterBtn');
    if (centerBtn) {
      centerBtn.addEventListener('click', function () {
        audio('click');
        var dz = window.innerWidth < 768 ? 0.62 : 1;
        var c = getCenterPos(dz);
        worldCards.forEach(function (el) { el.classList.remove('is-focus'); });
        glideTo(c.x, c.y, 0.42, 'power3.out', null, dz);
      });
    }

    var filterBtns = Array.prototype.slice.call(shell.querySelectorAll('[data-scr-filter]'));
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        audio('click');
        var cat = btn.getAttribute('data-scr-filter');
        filterBtns.forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
        worldCards.forEach(function (c) {
          c.classList.remove('is-focus');
          var dim = cat !== 'todo' && c.getAttribute('data-scr-cat') !== cat;
          c.classList.toggle('is-dim', dim);
          if (dim) {
            c.setAttribute('tabindex', '-1');
            c.setAttribute('aria-hidden', 'true');
          } else {
            c.removeAttribute('tabindex');
            c.removeAttribute('aria-hidden');
          }
          if (gsap && !isReduced()) {
            gsap.to(c, { opacity: dim ? 0.14 : 1, scale: dim ? 0.96 : 1, duration: 0.22, ease: 'power2.out' });
          } else {
            c.style.opacity = dim ? '0.14' : '';
            c.style.transform = '';
          }
        });
      });
    });
  }

  function unmount() {
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  if (window.POSMO_V2 && typeof window.POSMO_V2.registerSection === 'function') {
    window.POSMO_V2.registerSection('scroll', { render: render, mount: mount, unmount: unmount });
    window.POSMO_V2.registerSection('inicio', { render: render, mount: mount, unmount: unmount });
  }
})();
