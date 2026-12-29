/* ============================================================================
   POSMODERNECES — Web v2 Modular · Sección Nosotros (05_WEB/v2/sec_nosotros.js)
   Arquitectura editorial de 2 pantallas en blanco y negro puro (maqueta UX/UI
   + animaciones; sistema cromático se aplica en etapa posterior):
   - Pantalla 1 (Blanco #FFFFFF / tinta #121211): grilla suiza unificada de 3
     ejes [Foto vertical B&N limpia | Texto continuo en 2 columnas (p1+p2 /
     p3+p4)] con titular monumental alineado, revelado progresivo línea por
     línea (redaction-wipe) en orden natural + 2 Preguntas rectoras sin rótulo.
   - Pantalla 2 (Corte pleno a Carbón #121211 / texto #FFFFFF):
     "¿Querés sumar tu mirada a POSMODERNECES?" + 3 vías sintéticas y directas
     + CTAs sin redundancia + contacto/sede/redes + pie micro sobrio.
   Propiedad exclusiva: 05_WEB/v2/sec_nosotros.js
   ============================================================================ */
(function () {
  'use strict';

  var STYLE_ID = 'v2-style-nosotros';
  var CALIB_KEY = 'posmo_v2_nos_calib_bw_v1';
  var cleanupFns = [];

  var DEFAULT_CALIB = {
    wipeSpeed: 1.0,      // multiplicador de velocidad (0.5 lento .. 1.6 rápido)
    lenisDur: 1.05
  };

  function loadCalib() {
    try {
      var raw = localStorage.getItem(CALIB_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          return {
            wipeSpeed: Number(p.wipeSpeed) || 1.0,
            lenisDur: Number(p.lenisDur) || 1.05
          };
        }
      }
    } catch (e) {}
    return { wipeSpeed: DEFAULT_CALIB.wipeSpeed, lenisDur: DEFAULT_CALIB.lenisDur };
  }

  function saveCalib(c) {
    try { localStorage.setItem(CALIB_KEY, JSON.stringify(c)); } catch (e) {}
  }

  function isReduced() {
    if (window.POSMO_V2 && typeof window.POSMO_V2.isReducedMotion === 'function') {
      return window.POSMO_V2.isReducedMotion();
    }
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '/* === SEC NOSOTROS v3.2 · 2 PANTALLAS EN BLANCO Y NEGRO + REDACTION WIPE === */',
      '.sec-nos-root {',
      '  --nos-accent: #121211;',
      '  --nos-accent-fg: #FFFFFF;',
      '  --nos-accent-muted: #B8B8B0;',
      '  --nos-accent-line: rgba(255, 255, 255, 0.22);',
      '  background: #FFFFFF;',
      '  color: var(--nos-accent);',
      '  width: 100%;',
      '  position: relative;',
      '  overflow-x: clip;',
      '}',

      /* --- PANTALLA 1: MANIFIESTO EN BLANCO PURO --- */
      '.sec-nos-s1 {',
      '  background: #FFFFFF;',
      '  color: var(--nos-accent);',
      '  padding: clamp(20px, 3vh, 36px) clamp(24px, 4.5vw, 72px) clamp(40px, 5.5vh, 64px);',
      '  position: relative;',
      '}',
      '.sec-nos-s1-inner {',
      '  max-width: 1360px;',
      '  margin: 0 auto;',
      '}',

      /* Grilla suiza unificada: [Foto vertical limpia] + [2 columnas continuas de lectura] */
      '.sec-nos-grid {',
      '  display: grid;',
      '  grid-template-columns: minmax(250px, 330px) minmax(0, 1fr) minmax(0, 1fr);',
      '  column-gap: clamp(28px, 3.6vw, 52px);',
      '  row-gap: clamp(20px, 3.2vh, 34px);',
      '  align-items: start;',
      '}',

      /* Titular monumental alineado exactamente al eje de las 2 columnas de texto */
      '.sec-nos-hero-head {',
      '  grid-column: 2 / 4;',
      '  max-width: 780px;',
      '}',
      '.sec-nos-hero-h1 {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(34px, 4.4vw, 64px);',
      '  line-height: 1.02;',
      '  letter-spacing: -0.032em;',
      '  color: var(--nos-accent);',
      '}',
      '.sec-nos-hero-line {',
      '  display: block;',
      '}',

      /* Columna izquierda: foto vertical B&N limpia sin epígrafe */
      '.sec-nos-photo-col {',
      '  grid-column: 1;',
      '  margin: 0;',
      '}',
      '.sec-nos-photo-frame {',
      '  position: relative;',
      '  width: 100%;',
      '  aspect-ratio: 3 / 4;',
      '  overflow: hidden;',
      '  background: #FAF9F6;',
      '}',
      '.sec-nos-photo-img {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  display: block;',
      '  filter: grayscale(100%) contrast(1.08);',
      '}',
      '.sec-nos-photo-curtain {',
      '  position: absolute;',
      '  inset: 0;',
      '  background: var(--nos-accent);',
      '  transform-origin: right center;',
      '  will-change: transform;',
      '  z-index: 3;',
      '}',

      /* Columnas 2 y 3: texto continuo en 2 columnas limpias sin fragmentación */
      '.sec-nos-text-col {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 18px;',
      '  min-width: 0;',
      '}',
      '.sec-nos-p-block {',
      '  font-size: var(--text-body);',
      '  line-height: 1.56;',
      '  color: var(--nos-accent);',
      '  margin: 0;',
      '}',

      /* Línea sutil de 2 Preguntas rectoras alineada bajo las 2 columnas de lectura */
      '.sec-nos-questions {',
      '  grid-column: 2 / 4;',
      '  margin-top: clamp(8px, 1.5vh, 18px);',
      '  padding-top: 18px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.14);',
      '  display: grid;',
      '  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);',
      '  gap: 18px clamp(28px, 3.6vw, 52px);',
      '}',
      '.sec-nos-q-text {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(17px, 1.55vw, 21px);',
      '  line-height: 1.22;',
      '  letter-spacing: -0.02em;',
      '  color: var(--nos-accent);',
      '}',

      /* --- MECÁNICA DE REDACTION WIPE POR LÍNEA (ESTILO CLIP REFERENCIA) --- */
      '.rw-word-nowrap {',
      '  white-space: nowrap;',
      '}',
      '.rw-visual {',
      '  display: inline;',
      '}',
      '.rw-line {',
      '  position: relative;',
      '  display: inline-block;',
      '  vertical-align: top;',
      '  overflow: hidden;',
      '  padding-right: 2px;',
      '}',
      '.rw-text {',
      '  display: inline-block;',
      '  will-change: opacity;',
      '}',
      '.rw-mask {',
      '  position: absolute;',
      '  inset: 0;',
      '  background: var(--nos-accent);',
      '  transform-origin: right center;',
      '  transform: scaleX(0);',
      '  will-change: transform;',
      '  pointer-events: none;',
      '}',
      '.sec-nos-s2 .rw-mask {',
      '  background: var(--nos-accent-fg);',
      '}',

      /* --- PANTALLA 2: CORTE PLENO CONTRASTANTE (SUMATE + CONTACTO) --- */
      '.sec-nos-s2 {',
      '  min-height: calc(100vh - var(--topbar-h));',
      '  background: var(--nos-accent);',
      '  color: var(--nos-accent-fg);',
      '  padding: clamp(56px, 9vh, 108px) clamp(24px, 4.5vw, 72px) 32px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  justify-content: space-between;',
      '  gap: clamp(56px, 9vh, 96px);',
      '  position: relative;',
      '}',
      '.sec-nos-s2-inner {',
      '  max-width: 820px;',
      '  width: 100%;',
      '  margin: 0 auto;',
      '}',
      '.sec-nos-s2-head {',
      '  max-width: 820px;',
      '}',
      '.sec-nos-s2-h2 {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(32px, 3.85vw, 56px);',
      '  line-height: 1.03;',
      '  letter-spacing: -0.032em;',
      '  color: var(--nos-accent-fg);',
      '}',
      '.sec-nos-s2-sub {',
      '  margin-top: 22px;',
      '  max-width: 50ch;',
      '  font-size: var(--text-h);',
      '  line-height: 1.48;',
      '  color: var(--nos-accent-muted);',
      '}',

      /* 3 Vías limpias sin cajas (tipografía + filete sutil) */
      '.sec-nos-vias {',
      '  margin-top: clamp(36px, 5vh, 52px);',
      '  max-width: 820px;',
      '  border-top: 1px solid var(--nos-accent-line);',
      '}',
      '.sec-nos-via-row {',
      '  display: grid;',
      '  grid-template-columns: 44px 190px minmax(0, 1fr);',
      '  gap: 10px 20px;',
      '  padding: 16px 0;',
      '  border-bottom: 1px solid var(--nos-accent-line);',
      '  align-items: baseline;',
      '  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);',
      '}',
      '.sec-nos-via-row:hover {',
      '  transform: translate3d(8px, 0, 0);',
      '}',
      '.sec-nos-via-num {',
      '  font-size: var(--text-sm);',
      '  font-weight: 600;',
      '  color: var(--nos-accent-muted);',
      '}',
      '.sec-nos-via-name {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: 18px;',
      '  color: var(--nos-accent-fg);',
      '}',
      '.sec-nos-via-desc {',
      '  font-size: var(--text-body);',
      '  line-height: 1.45;',
      '  color: var(--nos-accent-muted);',
      '}',

      /* Botones secos rectangulares (como "GET CITY PASS" de la referencia) */
      '.sec-nos-s2-cta {',
      '  margin-top: 30px;',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  gap: 12px;',
      '}',
      '.sec-nos-rect-btn {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  padding: 12px 22px;',
      '  background: var(--nos-accent-fg);',
      '  color: var(--nos-accent);',
      '  border: 1.5px solid var(--nos-accent-fg);',
      '  font-size: var(--text-sm);',
      '  font-weight: 600;',
      '  letter-spacing: 0.04em;',
      '  text-transform: uppercase;',
      '  text-decoration: none;',
      '  cursor: pointer;',
      '  transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 160ms var(--ease-out);',
      '}',
      '.sec-nos-rect-btn:hover {',
      '  background: #E2E2DC;',
      '  border-color: #E2E2DC;',
      '  color: #121211;',
      '  transform: translateY(-1px);',
      '}',
      '.sec-nos-rect-btn.is-ghost {',
      '  background: transparent;',
      '  color: var(--nos-accent-fg);',
      '  border-color: var(--nos-accent-line);',
      '}',
      '.sec-nos-rect-btn.is-ghost:hover {',
      '  background: var(--nos-accent-fg);',
      '  border-color: var(--nos-accent-fg);',
      '  color: var(--nos-accent);',
      '}',

      /* Bloque inferior derecho estilo CONTACTS / OFFICE / FOLLOW + barra de pie */
      '.sec-nos-s2-bottom {',
      '  max-width: 1360px;',
      '  width: 100%;',
      '  margin: 0 auto;',
      '}',
      '.sec-nos-contact-col {',
      '  margin-left: auto;',
      '  width: min(320px, 100%);',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 20px;',
      '  margin-bottom: 42px;',
      '}',
      '.sec-nos-c-label {',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.08em;',
      '  text-transform: uppercase;',
      '  color: var(--nos-accent-muted);',
      '  margin-bottom: 5px;',
      '}',
      '.sec-nos-c-val {',
      '  font-size: var(--text-body);',
      '  line-height: 1.45;',
      '  color: var(--nos-accent-fg);',
      '}',
      '.sec-nos-c-val a {',
      '  color: inherit;',
      '  text-decoration: none;',
      '  border-bottom: 1px solid transparent;',
      '  transition: border-color 150ms var(--ease-out);',
      '}',
      '.sec-nos-c-val a:hover {',
      '  border-bottom-color: var(--nos-accent-fg);',
      '}',

      /* 3 Acordeones obligatorios de transparencia y reglas (AGENTS.md · al pie de #sumate) */
      '.sec-nos-policies {',
      '  margin-bottom: 42px;',
      '  border-top: 1px solid var(--nos-accent-line);',
      '}',
      '.sec-nos-policy-item {',
      '  border-bottom: 1px solid var(--nos-accent-line);',
      '}',
      '.sec-nos-policy-summary {',
      '  list-style: none;',
      '  display: flex;',
      '  align-items: baseline;',
      '  justify-content: space-between;',
      '  gap: 16px;',
      '  padding: 14px 0;',
      '  cursor: pointer;',
      '  font-size: 13.5px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.02em;',
      '  color: var(--nos-accent-fg);',
      '}',
      '.sec-nos-policy-summary::-webkit-details-marker { display: none; }',
      '.sec-nos-policy-sub {',
      '  font-size: 11.5px;',
      '  font-weight: 400;',
      '  color: var(--nos-accent-muted);',
      '}',
      '.sec-nos-policy-body {',
      '  padding: 0 0 18px;',
      '  max-width: 72ch;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 10px;',
      '  font-size: 13.5px;',
      '  line-height: 1.56;',
      '  color: var(--nos-accent-muted);',
      '}',
      '.sec-nos-policy-body strong {',
      '  color: var(--nos-accent-fg);',
      '}',
      '.sec-nos-policy-list {',
      '  list-style: none;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 7px;',
      '  padding-top: 4px;',
      '}',
      '.sec-nos-policy-list li {',
      '  padding-left: 12px;',
      '  position: relative;',
      '}',
      '.sec-nos-policy-list li::before {',
      '  content: "";',
      '  position: absolute;',
      '  left: 0;',
      '  top: 9px;',
      '  width: 4px;',
      '  height: 4px;',
      '  background: var(--nos-accent-fg);',
      '}',

      /* Micro-pie limpio */
      '.sec-nos-footbar {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 12px 24px;',
      '  padding-top: 20px;',
      '  border-top: 1px solid var(--nos-accent-line);',
      '  font-size: 12px;',
      '  color: var(--nos-accent-muted);',
      '}',

      /* Calibrador discreto plegable abajo a la derecha */
      '.sec-nos-calib-wrap {',
      '  position: fixed;',
      '  right: 20px;',
      '  bottom: 16px;',
      '  z-index: 62;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: flex-end;',
      '}',
      '.sec-nos-calib-toggle {',
      '  padding: 7px 13px;',
      '  border-radius: 999px;',
      '  border: 1px solid rgba(18, 18, 17, 0.34);',
      '  background: rgba(255, 255, 255, 0.94);',
      '  color: #121211;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  backdrop-filter: blur(8px);',
      '}',
      '.sec-nos-calib-panel {',
      '  display: none;',
      '  margin-bottom: 8px;',
      '  width: 268px;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  border: 1.5px solid #121211;',
      '  border-radius: 10px;',
      '  padding: 14px;',
      '  box-shadow: 0 12px 32px rgba(18, 18, 17, 0.16);',
      '  font-size: 12px;',
      '}',
      '.sec-nos-calib-panel.is-open { display: block; }',
      '.sec-nos-calib-row { margin-bottom: 10px; }',
      '.sec-nos-calib-row label { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 4px; }',
      '.sec-nos-calib-row input[type="range"] { width: 100%; accent-color: #121211; }',
      '.sec-nos-calib-btns { display: flex; gap: 6px; margin-top: 6px; }',
      '.sec-nos-calib-chip {',
      '  flex: 1; padding: 6px 8px; border: 1px solid rgba(18,18,17,0.28); border-radius: 6px;',
      '  background: #FAF9F6; color: #121211; font-size: 12px; font-weight: 600; cursor: pointer;',
      '}',
      '.sec-nos-calib-chip.is-on { background: #121211; color: #FFFFFF; border-color: #121211; }',

      /* --- RESPONSIVO --- */
      '@media (max-width: 1040px) {',
      '  .sec-nos-grid {',
      '    grid-template-columns: repeat(2, minmax(0, 1fr));',
      '    gap: 28px;',
      '  }',
      '  .sec-nos-hero-head { grid-column: 1 / -1; }',
      '  .sec-nos-photo-col { grid-column: 1 / -1; }',
      '  .sec-nos-photo-frame { max-width: 380px; }',
      '  .sec-nos-questions { grid-column: 1 / -1; }',
      '  .sec-nos-via-row { grid-template-columns: 36px minmax(0, 1fr); }',
      '  .sec-nos-via-desc { grid-column: 1 / -1; }',
      '  .sec-nos-calib-wrap { display: none; }',
      '}',
      '@media (max-width: 767px) {',
      '  .sec-nos-s1 { padding: 18px 16px 48px; }',
      '  .sec-nos-s2 { padding: 48px 16px 72px; gap: 48px; }',
      '  .sec-nos-grid {',
      '    grid-template-columns: minmax(0, 1fr);',
      '    row-gap: 22px;',
      '  }',
      '  .sec-nos-hero-head {',
      '    grid-column: 1;',
      '    padding-bottom: 14px;',
      '    border-bottom: 1.5px solid var(--nos-accent);',
      '  }',
      '  .sec-nos-hero-h1 {',
      '    font-size: clamp(32px, 9.2vw, 44px);',
      '    line-height: 0.96;',
      '    letter-spacing: -0.036em;',
      '  }',
      '  .sec-nos-photo-col {',
      '    grid-column: 1;',
      '    display: grid;',
      '    grid-template-columns: minmax(0, 1fr) 74px;',
      '    gap: 12px;',
      '    align-items: end;',
      '  }',
      '  .sec-nos-photo-col::after {',
      '    content: "BS AS · ARCHIVO EN CONSTRUCCIÓN";',
      '    writing-mode: vertical-rl;',
      '    transform: rotate(180deg);',
      '    font-size: 9.5px;',
      '    font-weight: 600;',
      '    letter-spacing: 0.16em;',
      '    text-transform: uppercase;',
      '    color: var(--nos-accent);',
      '    opacity: 0.65;',
      '    justify-self: end;',
      '    padding: 4px 0;',
      '    border-left: 1px solid rgba(18, 18, 17, 0.22);',
      '    padding-left: 8px;',
      '  }',
      '  .sec-nos-photo-frame {',
      '    max-width: none;',
      '    width: 100%;',
      '    aspect-ratio: 4 / 5;',
      '  }',
      '  .sec-nos-text-col:nth-of-type(1) {',
      '    max-width: 92%;',
      '    padding-right: 4px;',
      '  }',
      '  .sec-nos-text-col:nth-of-type(2) {',
      '    margin-left: 8%;',
      '    padding-left: 14px;',
      '    border-left: 1.5px solid var(--nos-accent);',
      '  }',
      '  .sec-nos-questions {',
      '    grid-template-columns: 1fr;',
      '    gap: 16px;',
      '    border-top: 1.5px solid var(--nos-accent);',
      '    padding-top: 18px;',
      '  }',
      '  .sec-nos-q-text {',
      '    font-size: clamp(19px, 5.4vw, 24px);',
      '    line-height: 1.16;',
      '  }',
      '  .sec-nos-s2-h2 {',
      '    font-size: clamp(30px, 8.6vw, 42px);',
      '  }',
      '  .sec-nos-via-row {',
      '    grid-template-columns: 32px minmax(0, 1fr);',
      '    gap: 6px 12px;',
      '  }',
      '  .sec-nos-s2-cta {',
      '    flex-direction: column;',
      '  }',
      '  .sec-nos-rect-btn {',
      '    width: 100%;',
      '  }',
      '  .sec-nos-contact-col {',
      '    margin-left: 0;',
      '    width: 100%;',
      '  }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function esc(str) {
    return window.POSMO_V2 ? window.POSMO_V2.escapeHtml(str) : String(str == null ? '' : str);
  }

  function audio(fn, arg) {
    if (window.POSMO_AUDIO && typeof window.POSMO_AUDIO[fn] === 'function') {
      window.POSMO_AUDIO[fn](arg);
    }
  }

  function findItem(data, id) {
    if (!data || !Array.isArray(data.items)) return null;
    for (var i = 0; i < data.items.length; i++) {
      if (data.items[i].id === id) return data.items[i];
    }
    return null;
  }

  /* Divide texto en líneas reales preservando sr-only íntegro y uniendo rayas de inciso (—\u2060) */
  function splitIntoRedactionLines(el, revealed) {
    var raw = (el.getAttribute('data-raw-text') || el.textContent || '').replace(/\s+/g, ' ').trim();
    el.setAttribute('data-raw-text', raw);
    if (!raw) return [];

    /* Unir rayas de inciso con la palabra contigua para impedir quiebres huérfanos como "—honorarios" */
    var joined = raw.replace(/\u2014\s*/g, '\u2014\u2060').replace(/\s+\u2014\u2060/g, ' \u2014\u2060');
    var words = joined.split(' ');
    el.innerHTML = words.map(function (w) {
      var nw = w.indexOf('\u2014') !== -1 ? ' rw-word-nowrap' : '';
      return '<span class="rw-word' + nw + '">' + esc(w) + '</span>';
    }).join(' ');

    var wordEls = Array.prototype.slice.call(el.querySelectorAll('.rw-word'));
    var lines = [];
    var currentTop = null;
    var bucket = [];

    wordEls.forEach(function (wEl) {
      var top = Math.round(wEl.offsetTop);
      if (currentTop === null || Math.abs(top - currentTop) <= 4) {
        currentTop = top;
        bucket.push(wEl.textContent);
      } else {
        lines.push(bucket.join(' '));
        bucket = [wEl.textContent];
        currentTop = top;
      }
    });
    if (bucket.length) lines.push(bucket.join(' '));

    var visualHtml = lines.map(function (lineText) {
      var tStyle = revealed ? ' style="opacity:1;"' : '';
      var mStyle = revealed ? ' style="transform:scaleX(0);"' : '';
      return '<span class="rw-line"><span class="rw-text"' + tStyle + '>' + esc(lineText) + '</span><span class="rw-mask" aria-hidden="true"' + mStyle + '></span></span>';
    }).join('<br>');

    el.innerHTML = '<span class="sr-only">' + esc(raw) + '</span><span class="rw-visual" aria-hidden="true">' + visualHtml + '</span>';
    return Array.prototype.slice.call(el.querySelectorAll('.rw-line'));
  }

  function renderPolicyDetails(transp, gob, conv) {
    var blocks = [];
    if (transp && (transp.titulo || transp.heading)) {
      blocks.push({
        title: transp.titulo || transp.heading,
        sub: transp.datoIndice || 'Política v1.0',
        parrafos: Array.isArray(transp.parrafos) ? transp.parrafos : [],
        lista: Array.isArray(transp.lista) ? transp.lista : []
      });
    }
    if (gob && (gob.titulo || gob.heading)) {
      blocks.push({
        title: gob.titulo || gob.heading,
        sub: gob.datoIndice || 'Gobernanza abierta',
        parrafos: Array.isArray(gob.parrafos) ? gob.parrafos : [],
        lista: Array.isArray(gob.lista) ? gob.lista : []
      });
    }
    if (conv && Array.isArray(conv.reglas) && conv.reglas.length) {
      blocks.push({
        title: 'Reglas de envío, autoría (Ley 11.723) y derecho a réplica',
        sub: 'Convocatoria abierta',
        parrafos: conv.bajada ? [conv.bajada] : [],
        lista: conv.reglas.map(function (r) { return { etiqueta: '', texto: r }; })
      });
    }
    if (!blocks.length) return '';
    return (
      '<div class="sec-nos-policies" aria-label="Transparencia editorial, gobernanza y reglas">' +
      blocks.map(function (b) {
        var ps = b.parrafos.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
        var ls = b.lista.length
          ? '<ul class="sec-nos-policy-list">' + b.lista.map(function (item) {
              return '<li>' + (item.etiqueta ? '<strong>' + esc(item.etiqueta) + ':</strong> ' : '') + esc(item.texto || '') + '</li>';
            }).join('') + '</ul>'
          : '';
        return (
          '<details class="sec-nos-policy-item">' +
            '<summary class="sec-nos-policy-summary">' +
              '<span>' + esc(b.title) + '</span>' +
              '<span class="sec-nos-policy-sub">' + esc(b.sub) + ' +</span>' +
            '</summary>' +
            '<div class="sec-nos-policy-body">' + ps + ls + '</div>' +
          '</details>'
        );
      }).join('') +
      '</div>'
    );
  }

  function render(container, data) {
    injectStyles();

    var calib = loadCalib();
    var madre = findItem(data, 'nosotros-texto-madre') || {};
    var transp = findItem(data, 'nosotros-transparencia-ia') || {};
    var gob = findItem(data, 'nosotros-gobernanza-erratas') || {};
    var conv = findItem(data, 'nosotros-convocatoria') || {};
    var entrevista01 = findItem(data, 'voces-001-jacubovich') || {};

    var parrafos = Array.isArray(madre.parrafos) ? madre.parrafos : [];
    var preguntas = Array.isArray(madre.lista) ? madre.lista.filter(function (x) { return /pregunta/i.test(x.etiqueta || ''); }) : [];
    var p1 = parrafos[0] || '';
    var p2 = parrafos[1] || '';
    var p3 = parrafos[2] || '';
    var p4 = parrafos[3] || '';

    var photoUrl = (entrevista01.slides && entrevista01.slides[0] && entrevista01.slides[0].src)
      || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=960&q=80';

    var email = conv.contactoEmail || (data && data.meta && data.meta.contacto && data.meta.contacto.email) || 'hola@posmoderneces.ar';
    var ig = conv.contactoIg || (data && data.meta && data.meta.contacto && data.meta.contacto.instagram) || '@posmoderneces';

    var ui = (data && data.meta && data.meta.ui) || {};
    var html = [
      '<div class="sec-nos-root" id="secNosRoot">',

      /* =====================================================================
         PANTALLA 1 · BLANCO PURO · FOTO LIMPIA + 2 COLUMNAS CONTINUAS DE LECTURA
         ===================================================================== */
      '  <section class="sec-nos-s1" id="nosScreen1">',
      '    <div class="sec-nos-s1-inner">',
      '      <div class="sec-nos-grid">',
      '        <header class="sec-nos-hero-head">',
      '          <h1 class="sec-nos-hero-h1">',
      '            <span class="sec-nos-hero-line" data-rw-hero data-edit-path="meta.ui.nosHero0">' + esc(ui.nosHero0 || 'Un archivo abierto') + '</span>',
      '            <span class="sec-nos-hero-line" data-rw-hero data-edit-path="meta.ui.nosHero1">' + esc(ui.nosHero1 || 'de arquitectura y oficio') + '</span>',
      '            <span class="sec-nos-hero-line" data-rw-hero data-edit-path="meta.ui.nosHero2">' + esc(ui.nosHero2 || 'desde Buenos Aires') + '</span>',
      '          </h1>',
      '        </header>',

      '        <figure class="sec-nos-photo-col">',
      '          <div class="sec-nos-photo-frame">',
      '            <img class="sec-nos-photo-img" src="' + esc(photoUrl) + '" alt="Mesa de trabajo y arquitectura — POSMODERNECES" referrerpolicy="no-referrer" />',
      '            <div class="sec-nos-photo-curtain" id="nosPhotoCurtain" aria-hidden="true"></div>',
      '          </div>',
      '        </figure>',

      '        <div class="sec-nos-text-col">',
      '          <p class="sec-nos-p-block" data-rw-p="0" data-edit-path="items.nosotros-texto-madre.parrafos.0" data-edit-multiline="1">' + esc(p1) + '</p>',
      '          <p class="sec-nos-p-block" data-rw-p="1" data-edit-path="items.nosotros-texto-madre.parrafos.1" data-edit-multiline="1">' + esc(p2) + '</p>',
      '        </div>',

      '        <div class="sec-nos-text-col">',
      '          <p class="sec-nos-p-block" data-rw-p="2" data-edit-path="items.nosotros-texto-madre.parrafos.2" data-edit-multiline="1">' + esc(p3) + '</p>',
      '          <p class="sec-nos-p-block" data-rw-p="3" data-edit-path="items.nosotros-texto-madre.parrafos.3" data-edit-multiline="1">' + esc(p4) + '</p>',
      '        </div>',

      '        <div class="sec-nos-questions">',
      '          <div class="sec-nos-q-text" data-rw-q data-edit-path="items.nosotros-texto-madre.lista.0.texto">' + esc((preguntas[0] && preguntas[0].texto) || '¿Qué hacemos y qué impacto tiene?') + '</div>',
      '          <div class="sec-nos-q-text" data-rw-q data-edit-path="items.nosotros-texto-madre.lista.1.texto">' + esc((preguntas[1] && preguntas[1].texto) || '¿Qué arquitectos estamos formando? ¿Responden al futuro que se avecina?') + '</div>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',

      /* =====================================================================
         PANTALLA 2 · CORTE PLENO CARBÓN (#121211) · SUMÁ TU MIRADA
         ===================================================================== */
      '  <section class="sec-nos-s2" id="sumate" data-anchor="sumate">',
      '    <div class="sec-nos-s2-inner">',
      '      <div class="sec-nos-s2-head">',
      '        <h2 class="sec-nos-s2-h2">',
      '          <span class="sec-nos-hero-line" data-rw-s2 data-edit-path="meta.ui.nosS2Line0">' + esc(ui.nosS2Line0 || '¿Querés sumar tu mirada') + '</span>',
      '          <span class="sec-nos-hero-line" data-rw-s2 data-edit-path="meta.ui.nosS2Line1">' + esc(ui.nosS2Line1 || 'a POSMODERNECES?') + '</span>',
      '        </h2>',
      '        <p class="sec-nos-s2-sub" data-edit-path="meta.ui.nosS2Sub" data-edit-multiline="1">' + esc(ui.nosS2Sub || 'Este archivo se arma entre estudios, docentes, estudiantes y gente del oficio. Si tenés algo que sumar a la conversación, escribinos.') + '</p>',
      '      </div>',

      '      <div class="sec-nos-vias">',
      '        <div class="sec-nos-via-row" data-nos-via>',
      '          <span class="sec-nos-via-num">01</span>',
      '          <span class="sec-nos-via-name">Obras</span>',
      '          <span class="sec-nos-via-desc">Mandanos un proyecto construido con sus planos, fotos y la historia real detrás de la obra: qué problema resolvió y qué dejó en el camino.</span>',
      '        </div>',
      '        <div class="sec-nos-via-row" data-nos-via>',
      '          <span class="sec-nos-via-num">02</span>',
      '          <span class="sec-nos-via-name">Voces</span>',
      '          <span class="sec-nos-via-desc">Proponé una entrevista, un estudio para visitar o un texto firmado con una pregunta que valga la pena abrir.</span>',
      '        </div>',
      '        <div class="sec-nos-via-row" data-nos-via>',
      '          <span class="sec-nos-via-num">03</span>',
      '          <span class="sec-nos-via-name">Colaboradores</span>',
      '          <span class="sec-nos-via-desc">Sumate a investigar, relevar obras o editar piezas puntuales junto al equipo. Tu trabajo va firmado siempre.</span>',
      '        </div>',
      '      </div>',

      '      <div class="sec-nos-s2-cta">',
      '        <a class="sec-nos-rect-btn" href="mailto:' + esc(email) + '?subject=POSMODERNECES%20%C2%B7%20Sumar%20mi%20mirada" data-nos-sfx>Escribir por mail</a>',
      '        <a class="sec-nos-rect-btn is-ghost" href="https://instagram.com/' + esc(ig.replace(/^@/, '')) + '" target="_blank" rel="noopener noreferrer" data-nos-sfx>Instagram ' + esc(ig) + '</a>',
      '      </div>',
      '    </div>',

      '    <div class="sec-nos-s2-bottom">',
             renderPolicyDetails(transp, gob, conv),
      '      <div class="sec-nos-contact-col">',
      '        <div>',
      '          <div class="sec-nos-c-label">Contacto</div>',
      '          <div class="sec-nos-c-val"><a href="mailto:' + esc(email) + '">' + esc(email) + '</a></div>',
      '        </div>',
      '        <div>',
      '          <div class="sec-nos-c-label">Sede</div>',
      '          <div class="sec-nos-c-val">Buenos Aires, Argentina<br>Archivo abierto · v1.0</div>',
      '        </div>',
      '        <div>',
      '          <div class="sec-nos-c-label">Seguir</div>',
      '          <div class="sec-nos-c-val"><a href="https://instagram.com/' + esc(ig.replace(/^@/, '')) + '" target="_blank" rel="noopener noreferrer">Instagram (' + esc(ig) + ')</a></div>',
      '        </div>',
      '      </div>',

      '      <footer class="sec-nos-footbar">',
      '        <span>© 2026 POSMODERNECES</span>',
      '        <span>Nuestro lugar mañana.</span>',
      '        <span>Dirección editorial: Nicolás O. Robledo</span>',
      '      </footer>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    container.innerHTML = html;
  }

  function mount(container) {
    unmount();

    var root = container.querySelector('#secNosRoot');
    if (!root) return;

    var calib = loadCalib();
    var gsap = window.gsap;
    var ST = window.ScrollTrigger;
    var localTriggers = [];
    var tl1 = null;
    var tl2 = null;
    var resizeObs = null;
    var resizeTimer = null;
    var bootTimer = null;
    var lastWidth = root.offsetWidth;
    var userHasScrolled = false;

    function onUserScrollGesture() { userHasScrolled = true; }
    window.addEventListener('wheel', onUserScrollGesture, { passive: true });
    window.addEventListener('touchmove', onUserScrollGesture, { passive: true });
    window.addEventListener('keydown', onUserScrollGesture, { passive: true });

    function syncBodyContrast(inS2) {
      document.body.classList.remove('nos-contrast-cobalt', 'nos-contrast-dark');
      if (inS2) {
        document.body.classList.add('nos-contrast-dark');
      }
    }

    function killTl1() {
      if (tl1) { try { tl1.kill(); } catch (e) {} tl1 = null; }
    }

    function killTl2() {
      if (tl2) { try { tl2.kill(); } catch (e) {} tl2 = null; }
    }

    /* Coreografía compacta (~1.55s): columnas 1 y 2 en paralelo con desfase 120ms, cero audio automático */
    function runScreen1Reveal(forceComplete) {
      killTl1();
      var curtain = root.querySelector('#nosPhotoCurtain');
      var heroEls = Array.prototype.slice.call(root.querySelectorAll('[data-rw-hero]'));
      var pEls = Array.prototype.slice.call(root.querySelectorAll('[data-rw-p]')).sort(function (a, b) {
        return (parseInt(a.getAttribute('data-rw-p'), 10) || 0) - (parseInt(b.getAttribute('data-rw-p'), 10) || 0);
      });
      var qEls = Array.prototype.slice.call(root.querySelectorAll('[data-rw-q]'));

      var skipAnim = isReduced() || !gsap || forceComplete;
      var heroLines = [];
      heroEls.forEach(function (el) { heroLines = heroLines.concat(splitIntoRedactionLines(el, skipAnim)); });

      var paraLineGroups = pEls.map(function (el) { return splitIntoRedactionLines(el, skipAnim); });
      var qLineGroups = qEls.map(function (el) { return splitIntoRedactionLines(el, skipAnim); });

      if (skipAnim) {
        if (curtain) curtain.style.transform = 'scaleX(0)';
        root.querySelectorAll('.rw-mask').forEach(function (m) { m.style.transform = 'scaleX(0)'; });
        root.querySelectorAll('.rw-text').forEach(function (t) { t.style.opacity = '1'; });
        return;
      }

      var sp = calib.wipeSpeed || 1.0;
      tl1 = gsap.timeline();

      var allS1Lines = heroLines.slice();
      paraLineGroups.forEach(function (g) { allS1Lines = allS1Lines.concat(g); });
      qLineGroups.forEach(function (g) { allS1Lines = allS1Lines.concat(g); });

      allS1Lines.forEach(function (line) {
        var txt = line.querySelector('.rw-text');
        var mask = line.querySelector('.rw-mask');
        if (txt) gsap.set(txt, { opacity: 0 });
        if (mask) gsap.set(mask, { scaleX: 0, transformOrigin: 'left center' });
      });

      /* 1. H1: 160ms cubrir + 180ms descubrir, stagger 55ms */
      heroLines.forEach(function (line, i) {
        var txt = line.querySelector('.rw-text');
        var mask = line.querySelector('.rw-mask');
        var at = i * (0.055 / sp);
        tl1.to(mask, { scaleX: 1, duration: 0.16 / sp, ease: 'power3.inOut' }, at)
          .set(txt, { opacity: 1 }, at + 0.16 / sp)
          .set(mask, { transformOrigin: 'right center' }, at + 0.16 / sp)
          .to(mask, { scaleX: 0, duration: 0.18 / sp, ease: 'power3.out' }, at + 0.16 / sp);
      });

      /* 2. Cortina foto: 520ms expo.inOut desde 80ms */
      if (curtain) {
        gsap.set(curtain, { scaleX: 1, transformOrigin: 'right center' });
        tl1.to(curtain, { scaleX: 0, duration: 0.52 / sp, ease: 'expo.inOut' }, 0.08 / sp);
      }

      /* 3. Columnas 1 (p0+p1) y 2 (p2+p3) en paralelo con desfase 120ms */
      var col1Lines = (paraLineGroups[0] || []).concat(paraLineGroups[1] || []);
      var col2Lines = (paraLineGroups[2] || []).concat(paraLineGroups[3] || []);

      function scheduleCol(lines, baseStart) {
        lines.forEach(function (line, idx) {
          var txt = line.querySelector('.rw-text');
          var mask = line.querySelector('.rw-mask');
          var at = (baseStart + idx * 0.035) / sp;
          tl1.to(mask, { scaleX: 1, duration: 0.13 / sp, ease: 'power2.inOut' }, at)
            .set(txt, { opacity: 1 }, at + 0.13 / sp)
            .set(mask, { transformOrigin: 'right center' }, at + 0.13 / sp)
            .to(mask, { scaleX: 0, duration: 0.16 / sp, ease: 'power3.out' }, at + 0.13 / sp);
        });
      }
      scheduleCol(col1Lines, 0.24);
      scheduleCol(col2Lines, 0.36);

      /* 4. Preguntas rectoras desde 950ms */
      qLineGroups.forEach(function (lines, qIdx) {
        lines.forEach(function (line, lIdx) {
          var txt = line.querySelector('.rw-text');
          var mask = line.querySelector('.rw-mask');
          var at = (0.95 + qIdx * 0.09 + lIdx * 0.04) / sp;
          tl1.to(mask, { scaleX: 1, duration: 0.14 / sp, ease: 'power2.inOut' }, at)
            .set(txt, { opacity: 1 }, at + 0.14 / sp)
            .set(mask, { transformOrigin: 'right center' }, at + 0.14 / sp)
            .to(mask, { scaleX: 0, duration: 0.16 / sp, ease: 'power3.out' }, at + 0.14 / sp);
        });
      });

      if (window.scrollY > 300 || location.hash.toLowerCase().indexOf('sumate') !== -1) {
        tl1.progress(1);
      }
    }

    function setupScreen2Scroll() {
      killTl2();
      var s2 = root.querySelector('#sumate');
      if (!s2) return;
      var skipAnim = isReduced() || !gsap || !ST;
      var s2HeadLines = [];
      root.querySelectorAll('[data-rw-s2]').forEach(function (el) {
        s2HeadLines = s2HeadLines.concat(splitIntoRedactionLines(el, skipAnim));
      });

      if (ST) {
        var stBar = ST.create({
          trigger: s2,
          start: 'top 68px',
          end: 'bottom top',
          onEnter: function () {
            syncBodyContrast(true);
            if (userHasScrolled) audio('station', 2);
          },
          onEnterBack: function () { syncBodyContrast(true); },
          onLeaveBack: function () { syncBodyContrast(false); }
        });
        localTriggers.push(stBar);
      }

      if (skipAnim) return;

      var sp = calib.wipeSpeed || 1.0;
      s2HeadLines.forEach(function (line) {
        gsap.set(line.querySelector('.rw-text'), { opacity: 0 });
        gsap.set(line.querySelector('.rw-mask'), { scaleX: 0, transformOrigin: 'left center' });
      });

      tl2 = gsap.timeline({
        scrollTrigger: { trigger: s2, start: 'top 76%', once: true }
      });
      if (tl2.scrollTrigger) localTriggers.push(tl2.scrollTrigger);

      s2HeadLines.forEach(function (line, i) {
        var txt = line.querySelector('.rw-text');
        var mask = line.querySelector('.rw-mask');
        var at = i * (0.08 / sp);
        tl2.to(mask, { scaleX: 1, duration: 0.18 / sp, ease: 'power3.inOut' }, at)
          .set(txt, { opacity: 1 }, at + 0.18 / sp)
          .set(mask, { transformOrigin: 'right center' }, at + 0.18 / sp)
          .to(mask, { scaleX: 0, duration: 0.22 / sp, ease: 'power3.out' }, at + 0.18 / sp);
      });

      var vias = root.querySelectorAll('[data-nos-via]');
      if (vias.length) {
        tl2.from(vias, {
          y: 18,
          opacity: 0,
          duration: 0.36 / sp,
          stagger: 0.07 / sp,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, 0.22 / sp);
      }
    }

    /* Botones CTA (cero audio automático en hover de filas) */
    root.querySelectorAll('[data-nos-sfx]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (window.POSMO_V2 && window.POSMO_V2.isReviewOn()) { e.preventDefault(); return; }
        audio('click');
      });
    });

    root.querySelectorAll('.sec-nos-policy-summary').forEach(function (el) {
      el.addEventListener('click', function () {
        audio('click');
        setTimeout(function () { if (window.POSMO_V2) window.POSMO_V2.refreshMotion(); }, 80);
      });
    });

    /* ResizeObserver solo de ancho (200ms debounce): re-segmenta en estado ya revelado */
    if ('ResizeObserver' in window) {
      resizeObs = new ResizeObserver(function () {
        if (!root.isConnected) return;
        var w = root.offsetWidth;
        if (Math.abs(w - lastWidth) < 8) return;
        lastWidth = w;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          if (!root.isConnected) return;
          root.querySelectorAll('[data-rw-hero], [data-rw-p], [data-rw-q], [data-rw-s2]').forEach(function (el) {
            splitIntoRedactionLines(el, true);
          });
          if (ST) ST.refresh();
        }, 200);
      });
      resizeObs.observe(root);
    }

    /* Calibrador en vivo */
    var calToggle = root.querySelector('#nosCalibToggle');
    var calPanel = root.querySelector('#nosCalibPanel');
    if (calToggle && calPanel) {
      calToggle.addEventListener('click', function () {
        if (window.POSMO_V2 && window.POSMO_V2.isReviewOn()) return;
        audio('click');
        calPanel.classList.toggle('is-open');
      });
    }
    var wipeRange = root.querySelector('#nosWipeRange');
    var wipeVal = root.querySelector('#nosWipeVal');
    if (wipeRange) {
      wipeRange.addEventListener('input', function () {
        calib.wipeSpeed = parseFloat(wipeRange.value);
        if (wipeVal) wipeVal.textContent = calib.wipeSpeed.toFixed(1) + 'x';
        saveCalib(calib);
      });
    }
    var replayBtn = root.querySelector('#nosReplayWipe');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        audio('click');
        runScreen1Reveal(false);
      });
    }
    var copyCalibBtn = root.querySelector('#nosCopyCalib');
    if (copyCalibBtn) {
      copyCalibBtn.addEventListener('click', function () {
        audio('click');
        var txt = 'Calibración Nosotros v3.3 (B&N + Tanda 2) -> wipeSpeed: ' + calib.wipeSpeed.toFixed(1) + 'x';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            copyCalibBtn.textContent = 'Copiado';
            setTimeout(function () { copyCalibBtn.textContent = 'Copiar ajuste'; }, 1500);
          });
        } else {
          prompt('Calibración:', txt);
        }
      });
    }

    cleanupFns.push(function () {
      clearTimeout(bootTimer);
      clearTimeout(resizeTimer);
      killTl1();
      killTl2();
      if (resizeObs) { try { resizeObs.disconnect(); } catch (e) {} resizeObs = null; }
      window.removeEventListener('wheel', onUserScrollGesture);
      window.removeEventListener('touchmove', onUserScrollGesture);
      window.removeEventListener('keydown', onUserScrollGesture);
      syncBodyContrast(false);
      localTriggers.forEach(function (t) { try { t.kill(); } catch (e) {} });
      localTriggers = [];
    });

    // Esperar fuentes (fallback cancelable 600ms) para corte de líneas exacto
    var started = false;
    function bootMotion() {
      if (started || !root.isConnected) return;
      started = true;
      clearTimeout(bootTimer);
      runScreen1Reveal(false);
      setupScreen2Scroll();
      if (ST) ST.refresh();
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { requestAnimationFrame(bootMotion); });
    } else {
      requestAnimationFrame(bootMotion);
    }
    bootTimer = setTimeout(bootMotion, 600);
  }

  function unmount() {
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
    document.body.classList.remove('nos-contrast-cobalt', 'nos-contrast-dark');
  }

  if (window.POSMO_V2 && typeof window.POSMO_V2.registerSection === 'function') {
    window.POSMO_V2.registerSection('nosotros', {
      render: render,
      mount: mount,
      unmount: unmount
    });
  }
})();
