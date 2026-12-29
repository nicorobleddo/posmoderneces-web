/* ============================================================================
   POSMODERNECES — Web v2 Modular · Sección AHORA (05_WEB/v2/sec_ahora.js)
   Etapa Tanda 1 (Blanco y Negro puro · UX/UI + composición panorámica):
   - Referente cinético/visual: 2016.promo (índice lateral sticky de meses +
     río continuo de titulares inline con box-decoration-break: clone y
     borde 1px por renglón, calibrado "más alejado" para lectura panorámica).
   - Al hacer clic en cualquier titular abre la Ficha de Nota a pantalla
     completa (100vw × 100vh) con interpretación propia, fuente primaria,
     Termómetro IA en B&N y navegación entre notas (misma lógica que Obras).
   - Cierre limpio "Enviar una noticia o dato" y Calibrador plegable.
   Registro: window.POSMO_V2.registerSection('ahora', { render, mount, unmount })
   ============================================================================ */
(function () {
  'use strict';

  var STYLE_ID = 'v2-style-ahora';
  var CALIB_KEY = 'posmo_v2_aho_calib_bw_v1';
  var EJES = [
    'Todos',
    'IA y tecnología',
    'Construcción',
    'Economía y oficio',
    'Sociedad y política'
  ];

  var DEFAULT_CALIB = {
    fontSize: 21,    // escala panorámica en px (16 .. 30)
    lineHeight: 1.98 // respiración entre renglones con borde (1.72 .. 2.25)
  };

  var state = {
    eje: 'Todos',
    activeMonth: null,
    submitOpen: false
  };

  /* Portadas visuales curadas por eje para la previsualización flotante al pasar el cursor */
  var EJE_COVERS = {
    'IA y tecnología': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=80',
    'Construcción': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=640&q=80',
    'Economía y oficio': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=640&q=80',
    'Sociedad y política': 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=640&q=80'
  };

  var activeContainer = null;
  var activeData = null;
  var cleanupFns = [];

  function loadCalib() {
    try {
      var raw = localStorage.getItem(CALIB_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          return {
            fontSize: Math.max(16, Math.min(30, Number(p.fontSize) || DEFAULT_CALIB.fontSize)),
            lineHeight: Math.max(1.72, Math.min(2.25, Number(p.lineHeight) || DEFAULT_CALIB.lineHeight))
          };
        }
      }
    } catch (e) {}
    return { fontSize: DEFAULT_CALIB.fontSize, lineHeight: DEFAULT_CALIB.lineHeight };
  }

  function saveCalib(c) {
    try { localStorage.setItem(CALIB_KEY, JSON.stringify(c)); } catch (e) {}
  }

  function isReviewActive() {
    return Boolean(window.POSMO_V2 && typeof window.POSMO_V2.isReviewOn === 'function' && window.POSMO_V2.isReviewOn());
  }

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

  function pad2(n) {
    var num = Number(n) || 0;
    return num < 10 ? '0' + num : String(num);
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
      '/* === SEC AHORA v2.1 · BLANCO Y NEGRO · MURO INLINE 2016.PROMO === */',
      '.sec-aho-root {',
      '  display: block;',
      '  width: 100%;',
      '  color: #121211;',
      '}',

      /* Encabezado editorial alineado a Obras */
      '.sec-aho-head {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: flex-end;',
      '  justify-content: space-between;',
      '  gap: 16px 32px;',
      '  padding-bottom: 20px;',
      '  margin-bottom: 28px;',
      '  border-bottom: 1px solid rgba(18, 18, 17, 0.16);',
      '}',
      '.sec-aho-head-main {',
      '  min-width: 0;',
      '}',
      '.sec-aho-title {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(32px, 4.2vw, 56px);',
      '  line-height: 0.96;',
      '  letter-spacing: -0.032em;',
      '  color: #121211;',
      '}',
      '.sec-aho-lead {',
      '  margin-top: 8px;',
      '  font-size: var(--text-body);',
      '  line-height: 1.48;',
      '  color: #52524D;',
      '  max-width: 56ch;',
      '}',

      /* Filtros por eje B&N */
      '.sec-aho-filters-wrap {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  gap: 6px;',
      '}',
      '.sec-aho-filter {',
      '  appearance: none;',
      '  padding: 6px 12px;',
      '  border: 1px solid rgba(18, 18, 17, 0.28);',
      '  border-radius: 0;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  font-family: var(--font-sans);',
      '  font-size: 12.5px;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out), border-color 140ms var(--ease-out);',
      '}',
      '.sec-aho-filter:hover,',
      '.sec-aho-filter.is-active {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  border-color: #121211;',
      '}',

      /* Grilla principal 2 columnas estilo 2016.promo (rail sticky izq + río inline der) */
      '.sec-aho-shell {',
      '  display: grid;',
      '  grid-template-columns: 176px minmax(0, 1fr);',
      '  gap: 40px;',
      '  align-items: start;',
      '}',

      '.sec-aho-rail {',
      '  position: sticky;',
      '  top: calc(var(--topbar-h) + 28px);',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 20px;',
      '  min-width: 0;',
      '}',

      '.sec-aho-maqueta-note {',
      '  padding: 8px 10px;',
      '  border-left: 2px solid #121211;',
      '  background: #FAF9F6;',
      '  font-size: 11.5px;',
      '  line-height: 1.42;',
      '  color: #52524D;',
      '}',
      '.sec-aho-maqueta-note strong {',
      '  color: #121211;',
      '}',

      '.sec-aho-month-nav {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 4px;',
      '  min-width: 0;',
      '}',
      '.sec-aho-mbtn {',
      '  appearance: none;',
      '  display: flex;',
      '  align-items: baseline;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  width: 100%;',
      '  padding: 5px 0 5px 10px;',
      '  border: none;',
      '  border-left: 2px solid transparent;',
      '  background: transparent;',
      '  color: #6B6B64;',
      '  font-family: var(--font-sans);',
      '  font-size: 13.5px;',
      '  font-weight: 400;',
      '  text-align: left;',
      '  cursor: pointer;',
      '  transition: color 160ms var(--ease-out), border-color 160ms var(--ease-out), background-color 160ms var(--ease-out);',
      '}',
      '.sec-aho-mbtn:hover {',
      '  color: #121211;',
      '}',
      '.sec-aho-mbtn.is-active {',
      '  color: #121211;',
      '  font-weight: 600;',
      '  border-left-color: #121211;',
      '}',
      '.sec-aho-mbtn-cnt {',
      '  font-size: 11.5px;',
      '  opacity: 0.65;',
      '  font-variant-numeric: tabular-nums;',
      '}',

      /* Micro-visor contextual en el rail (evita ruido adentro de los titulares) */
      '.sec-aho-inspector {',
      '  padding-top: 14px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.16);',
      '  font-size: 12px;',
      '  line-height: 1.48;',
      '  color: #52524D;',
      '  min-height: 68px;',
      '  font-variant-numeric: tabular-nums;',
      '  transition: opacity 120ms var(--ease-out);',
      '}',
      '.sec-aho-inspector strong {',
      '  display: block;',
      '  color: #121211;',
      '  font-weight: 600;',
      '  margin-bottom: 3px;',
      '}',

      '.sec-aho-rail-tools {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '  padding-top: 14px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.16);',
      '}',
      '.sec-aho-rail-btn {',
      '  appearance: none;',
      '  width: 100%;',
      '  padding: 7px 10px;',
      '  border: 1px solid rgba(18, 18, 17, 0.28);',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  font-family: var(--font-sans);',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  text-align: left;',
      '  cursor: pointer;',
      '  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out), border-color 140ms var(--ease-out);',
      '}',
      '.sec-aho-rail-btn:hover,',
      '.sec-aho-rail-btn.is-open {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  border-color: #121211;',
      '}',

      /* Calibrador plegable de escala panorámica */
      '.sec-aho-calib {',
      '  display: none;',
      '  padding: 12px;',
      '  border: 1px solid #121211;',
      '  background: #FAF9F6;',
      '  font-size: 12px;',
      '  color: #121211;',
      '}',
      '.sec-aho-calib.is-open {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 10px;',
      '}',
      '.sec-aho-calib-row {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 4px;',
      '}',
      '.sec-aho-calib-row label {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  font-weight: 600;',
      '  font-size: 11.5px;',
      '}',
      '.sec-aho-calib-row input[type="range"] {',
      '  width: 100%;',
      '  accent-color: #121211;',
      '}',

      /* Columna derecha: bloques mensuales y río tipográfico continuo */
      '.sec-aho-months {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 48px;',
      '  min-width: 0;',
      '}',
      '.sec-aho-month {',
      '  scroll-margin-top: 88px;',
      '}',
      '.sec-aho-month-kicker {',
      '  display: flex;',
      '  align-items: baseline;',
      '  justify-content: space-between;',
      '  gap: 12px;',
      '  font-size: 11.5px;',
      '  font-weight: 600;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.06em;',
      '  color: #52524D;',
      '  padding-bottom: 10px;',
      '  margin-bottom: 14px;',
      '  border-bottom: 1px solid rgba(18, 18, 17, 0.12);',
      '}',

      /* Río continuo inline con borde 1px clonado por renglón (2016.promo) */
      '.sec-aho-river {',
      '  font-family: var(--font-sans);',
      '  font-weight: 400;',
      '  font-size: var(--aho-size, 21px);',
      '  line-height: var(--aho-lh, 1.98);',
      '  letter-spacing: -0.016em;',
      '  color: #121211;',
      '  word-wrap: break-word;',
      '}',
      '.sec-aho-hook {',
      '  display: inline;',
      '  text-decoration: none;',
      '  color: #121211;',
      '  background: #FFFFFF;',
      '  border: 1px solid #121211;',
      '  padding: 0.16em 0.44em 0.2em;',
      '  box-decoration-break: clone;',
      '  -webkit-box-decoration-break: clone;',
      '  cursor: pointer;',
      '  transition: background-color 110ms var(--ease-out), color 110ms var(--ease-out);',
      '}',
      '.sec-aho-hook:hover,',
      '.sec-aho-hook:focus-visible {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  position: relative;',
      '  z-index: 2;',
      '}',
      '.sec-aho-river.is-hovering .sec-aho-hook:not(:hover):not(:focus-visible) {',
      '  opacity: 0.42;',
      '}',
      '.sec-aho-hook.is-hidden,',
      '.sec-aho-gap.is-hidden {',
      '  display: none;',
      '}',

      /* Tarjeta flotante de previsualización de portada al pasar por encima */
      '.sec-aho-preview {',
      '  position: fixed;',
      '  top: 0;',
      '  left: 0;',
      '  width: 304px;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  border: 1.5px solid #121211;',
      '  box-shadow: 0 24px 48px -14px rgba(18, 18, 17, 0.36);',
      '  pointer-events: none;',
      '  z-index: 82;',
      '  opacity: 0;',
      '  transform: translate3d(-9999px, -9999px, 0) scale(0.95);',
      '  transition: opacity 150ms var(--ease-out);',
      '  will-change: transform, opacity;',
      '  overflow: hidden;',
      '}',
      '.sec-aho-preview.is-visible {',
      '  opacity: 1;',
      '}',
      '.sec-aho-prev-cover {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 142px;',
      '  background: #121211;',
      '  border-bottom: 1px solid #121211;',
      '  overflow: hidden;',
      '}',
      '.sec-aho-prev-cover img {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  display: block;',
      '  color: transparent;',
      '  font-size: 0;',
      '  filter: grayscale(100%) contrast(1.12);',
      '}',
      '.sec-aho-prev-stamp {',
      '  position: absolute;',
      '  left: 10px;',
      '  top: 10px;',
      '  padding: 3px 7px;',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  font-size: 9.5px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.08em;',
      '  text-transform: uppercase;',
      '}',
      '.sec-aho-prev-pct {',
      '  position: absolute;',
      '  right: 10px;',
      '  bottom: 10px;',
      '  padding: 3px 7px;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  border: 1px solid #121211;',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  font-variant-numeric: tabular-nums;',
      '}',
      '.sec-aho-prev-body {',
      '  padding: 12px 14px 13px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 7px;',
      '}',
      '.sec-aho-prev-meta {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.06em;',
      '  text-transform: uppercase;',
      '  color: #52524D;',
      '}',
      '.sec-aho-prev-copy {',
      '  font-size: 12.5px;',
      '  line-height: 1.44;',
      '  color: #121211;',
      '  display: -webkit-box;',
      '  -webkit-line-clamp: 3;',
      '  -webkit-box-orient: vertical;',
      '  overflow: hidden;',
      '}',
      '.sec-aho-prev-cta {',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  color: #121211;',
      '}',
      '@media (max-width: 900px) {',
      '  .sec-aho-preview { display: none !important; }',
      '}',
      '.sec-aho-gap {',
      '  display: inline;',
      '  margin-right: 0.26em;',
      '}',

      '.sec-aho-empty {',
      '  padding: 28px 20px;',
      '  border: 1px solid #121211;',
      '  background: #FAF9F6;',
      '  font-size: var(--text-body);',
      '  color: #121211;',
      '}',

      /* Pie limpio "Enviar una noticia o dato" en B&N */
      '.sec-aho-footer {',
      '  margin-top: 56px;',
      '  padding-top: 24px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.16);',
      '}',
      '.sec-aho-submit-btn {',
      '  appearance: none;',
      '  width: 100%;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 10px;',
      '  padding: 15px 20px;',
      '  border: 1px solid #121211;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  font-family: var(--font-sans);',
      '  font-size: var(--text-h);',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);',
      '}',
      '.sec-aho-submit-btn:hover,',
      '.sec-aho-submit-btn[aria-expanded="true"] {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '}',
      '.sec-aho-submit-panel {',
      '  display: none;',
      '  border: 1px solid #121211;',
      '  border-top: none;',
      '  background: #FAF9F6;',
      '  padding: 22px 24px;',
      '}',
      '.sec-aho-submit-panel.is-open {',
      '  display: block;',
      '}',
      '.sec-aho-submit-grid {',
      '  display: grid;',
      '  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);',
      '  gap: 20px 32px;',
      '  align-items: start;',
      '}',
      '.sec-aho-submit-label {',
      '  font-size: 11.5px;',
      '  font-weight: 600;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.05em;',
      '  color: #52524D;',
      '  margin-bottom: 10px;',
      '}',
      '.sec-aho-channel-row {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  gap: 8px 10px;',
      '  margin-bottom: 8px;',
      '  font-size: var(--text-body);',
      '}',
      '.sec-aho-checklist {',
      '  list-style: none;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '}',
      '.sec-aho-checklist li {',
      '  font-size: var(--text-body);',
      '  line-height: 1.5;',
      '  padding-left: 14px;',
      '  position: relative;',
      '}',
      '.sec-aho-checklist li::before {',
      '  content: "";',
      '  position: absolute;',
      '  left: 0;',
      '  top: 9px;',
      '  width: 5px;',
      '  height: 5px;',
      '  background: #121211;',
      '}',

      /* Responsividad tablet y móvil (< 768px) */
      '@media (max-width: 900px) {',
      '  .sec-aho-shell { grid-template-columns: minmax(0, 1fr); gap: 22px; }',
      '  .sec-aho-rail { position: static; gap: 12px; min-width: 0; max-width: 100%; }',
      '  .sec-aho-month-nav { flex-direction: row; overflow-x: auto; max-width: 100%; gap: 6px; padding-bottom: 4px; scrollbar-width: none; }',
      '  .sec-aho-month-nav::-webkit-scrollbar { display: none; }',
      '  .sec-aho-mbtn { width: auto; flex-shrink: 0; white-space: nowrap; border: 1px solid rgba(18, 18, 17, 0.24); border-left-width: 1px; padding: 6px 11px; }',
      '  .sec-aho-mbtn.is-active { background: #121211; color: #FFFFFF; border-color: #121211; }',
      '  .sec-aho-inspector { display: none; }',
      '  .sec-aho-rail-tools { flex-direction: row; flex-wrap: wrap; border-top: none; padding-top: 0; }',
      '  .sec-aho-rail-btn { width: auto; }',
      '  .sec-aho-submit-grid { grid-template-columns: 1fr; }',
      '}',

      '@media (max-width: 767px) {',
      '  .sec-aho-head { padding-bottom: 16px; margin-bottom: 20px; }',
      '  .sec-aho-months { gap: 36px; }',
      '  .sec-aho-river { font-size: min(var(--aho-size, 21px), 17.5px); line-height: 1.96; }',
      '  .sec-aho-submit-btn { font-size: var(--text-body); padding: 13px 16px; }',
      '  .sec-aho-submit-panel { padding: 16px; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function getFilteredMonths(data) {
    var raw = data && Array.isArray(data.ahoraMuro) ? data.ahoraMuro : [];
    var filterEje = state.eje;
    var months = [];
    var totalAll = 0;
    var totalShown = 0;

    for (var i = 0; i < raw.length; i++) {
      var m = raw[i];
      var allTits = Array.isArray(m.titulares) ? m.titulares : [];
      totalAll += allTits.length;
      var filtered = filterEje === 'Todos'
        ? allTits
        : allTits.filter(function (t) { return t.eje === filterEje; });
      if (filtered.length > 0) {
        totalShown += filtered.length;
        months.push({
          mes: m.mes,
          slug: m.slug,
          titulares: filtered
        });
      }
    }
    return { months: months, totalAll: totalAll, totalShown: totalShown };
  }

  function renderHtml(data) {
    var calib = loadCalib();
    var allMonths = (data && Array.isArray(data.ahoraMuro) ? data.ahoraMuro : []).filter(function (m) {
      return m && Array.isArray(m.titulares) && m.titulares.length > 0;
    });
    var totalAll = allMonths.reduce(function (acc, m) { return acc + m.titulares.length; }, 0);
    var anyMaqueta = allMonths.some(function (m) {
      return m.titulares.some(function (t) { return (t.estado || 'maqueta') === 'maqueta'; });
    });

    if (!state.activeMonth || !allMonths.some(function (m) { return m.slug === state.activeMonth; })) {
      state.activeMonth = allMonths.length ? allMonths[0].slug : null;
    }

    var email = (data && data.meta && data.meta.contacto && data.meta.contacto.email) || 'hola@posmoderneces.ar';
    var ig = (data && data.meta && data.meta.contacto && data.meta.contacto.instagram) || '@posmoderneces';

    var filtersHtml = EJES.map(function (eje) {
      var isAct = state.eje === eje;
      return '<button type="button" class="sec-aho-filter' + (isAct ? ' is-active' : '') + '" data-aho-eje="' + esc(eje) + '" aria-pressed="' + (isAct ? 'true' : 'false') + '">' + esc(eje) + '</button>';
    }).join('');

    var monthNavHtml = allMonths.map(function (m) {
      var isAct = state.activeMonth === m.slug;
      return (
        '<button type="button" class="sec-aho-mbtn' + (isAct ? ' is-active' : '') + '" data-aho-goto="' + esc(m.slug) + '">' +
          '<span>' + esc(m.mes) + '</span>' +
          '<span class="sec-aho-mbtn-cnt" data-aho-mcnt="' + esc(m.slug) + '">' + pad2(m.titulares.length) + '</span>' +
        '</button>'
      );
    }).join('');

    var monthsHtml = allMonths.map(function (m) {
      var hooksHtml = m.titulares.map(function (t) {
        var est = t.estado || 'maqueta';
        var cover = t.portada || EJE_COVERS[t.eje] || EJE_COVERS['IA y tecnología'];
        return (
          '<a href="#' + esc(t.id) + '" class="sec-aho-hook" ' +
            'data-edit-path="ahoraMuro.' + esc(t.id) + '.titulo" ' +
            'data-aho-tid="' + esc(t.id) + '" ' +
            'data-aho-date="' + esc(t.fecha || '') + '" ' +
            'data-aho-eje="' + esc(t.eje || '') + '" ' +
            'data-aho-estado="' + esc(est) + '" ' +
            'data-aho-pct="' + String(typeof t.realPct === 'number' ? t.realPct : 50) + '" ' +
            'data-aho-cover="' + esc(cover) + '" ' +
            'data-aho-blurb="' + esc(t.queCambia || '') + '" ' +
            'data-aho-tag="' + esc(t.etiqueta || '') + '">' +
            esc(t.titulo) +
          '</a><span class="sec-aho-gap" data-aho-gap-for="' + esc(t.id) + '"> </span>'
        );
      }).join('');

      return (
        '<section class="sec-aho-month" id="aho-mes-' + esc(m.slug) + '" data-aho-month="' + esc(m.slug) + '">' +
          '<div class="sec-aho-month-kicker">' +
            '<span>' + esc(m.mes) + '</span>' +
            '<span data-aho-mkicker="' + esc(m.slug) + '">' + pad2(m.titulares.length) + (m.titulares.length === 1 ? ' nota' : ' notas') + '</span>' +
          '</div>' +
          '<div class="sec-aho-river">' + hooksHtml + '</div>' +
        '</section>'
      );
    }).join('');

    var submitPanelHtml =
      '<div class="sec-aho-submit-panel' + (state.submitOpen ? ' is-open' : '') + '" id="secAhoSubmitPanel">' +
        '<div class="sec-aho-submit-grid">' +
          '<div>' +
            '<div class="sec-aho-submit-label">Canales directos</div>' +
            '<div class="sec-aho-channel-row">' +
              '<span>Correo editorial:</span>' +
              '<strong>' + esc(email) + '</strong>' +
              '<button type="button" class="v2-btn" data-aho-copy-mail="' + esc(email) + '">Copiar mail</button>' +
            '</div>' +
            '<div class="sec-aho-channel-row">' +
              '<span>Instagram:</span>' +
              '<strong>' + esc(ig) + '</strong>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<div class="sec-aho-submit-label">Qué 3 datos enviar</div>' +
            '<ul class="sec-aho-checklist">' +
              '<li><strong>Hecho concreto:</strong> qué cambió en herramientas, normativa, costos o estudio y en qué fecha.</li>' +
              '<li><strong>Fuente primaria:</strong> enlace al documento oficial, informe técnico, pliego o registro verificable.</li>' +
              '<li><strong>Impacto en el oficio:</strong> por qué modifica decisiones reales en la mesa de trabajo, obra o formación.</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>';

    return (
      '<div class="sec-aho-root" id="secAhoRoot" style="--aho-size:' + calib.fontSize + 'px;--aho-lh:' + calib.lineHeight + ';">' +
        '<header class="sec-aho-head">' +
          '<div class="sec-aho-head-main">' +
            '<h1 class="sec-aho-title" data-edit-path="meta.ui.ahoraTitle">' + esc((data && data.meta && data.meta.ui && data.meta.ui.ahoraTitle) || 'AHORA') + '</h1>' +
            '<p class="sec-aho-lead" data-edit-path="meta.ui.ahoraLead">' + esc((data && data.meta && data.meta.ui && data.meta.ui.ahoraLead) || 'Coyuntura, IA y oficio desde Buenos Aires. Elegí un titular para abrir nuestra interpretación y su fuente primaria.') + '</p>' +
          '</div>' +
          '<div class="sec-aho-filters-wrap" role="group" aria-label="Filtrar titulares por eje">' +
            filtersHtml +
          '</div>' +
        '</header>' +

        '<div class="sec-aho-shell">' +
          '<aside class="sec-aho-rail" aria-label="Índice cronológico de meses">' +
            (anyMaqueta ? '<div class="sec-aho-maqueta-note"><strong>MAQUETA:</strong> archivo de titulares en preparación; verificar fuente primaria antes de publicar.</div>' : '') +
            '<nav class="sec-aho-month-nav">' + monthNavHtml + '</nav>' +
            '<div class="sec-aho-inspector" id="secAhoInspector">' +
              '<strong>' + pad2(totalAll) + ' titulares en panorama</strong>' +
              'Pasá el cursor o tocá cualquiera para abrir su lectura completa.' +
            '</div>' +
            '<div class="sec-aho-rail-tools">' +
              '<button type="button" class="sec-aho-rail-btn" data-aho-jump-submit="1">+ Enviar noticia o dato</button>' +
            '</div>' +
          '</aside>' +

          '<div class="sec-aho-months" id="secAhoMonths">' +
            monthsHtml +
            '<div class="sec-aho-empty" id="secAhoEmpty" style="display:none;">No hay titulares cargados para el eje seleccionado.</div>' +
          '</div>' +
        '</div>' +

        '<div class="sec-aho-preview" id="secAhoPreview" aria-hidden="true">' +
          '<div class="sec-aho-prev-cover">' +
            '<img id="ahoPrevImg" src="" alt="" referrerpolicy="no-referrer" onerror="this.style.opacity=\'0\'" />' +
            '<span class="sec-aho-prev-stamp" id="ahoPrevStamp"></span>' +
            '<span class="sec-aho-prev-pct" id="ahoPrevPct"></span>' +
          '</div>' +
          '<div class="sec-aho-prev-body">' +
            '<div class="sec-aho-prev-meta"><span id="ahoPrevDate"></span><span id="ahoPrevEje"></span></div>' +
            '<p class="sec-aho-prev-copy" id="ahoPrevCopy"></p>' +
            '<span class="sec-aho-prev-cta">Abrir lectura completa &rarr;</span>' +
          '</div>' +
        '</div>' +

        '<footer class="sec-aho-footer" id="secAhoFooter">' +
          '<button type="button" class="sec-aho-submit-btn" data-aho-toggle-submit="1" aria-expanded="' + (state.submitOpen ? 'true' : 'false') + '" aria-controls="secAhoSubmitPanel">' +
            'Enviar una noticia o dato' +
          '</button>' +
          submitPanelHtml +
        '</footer>' +
      '</div>'
    );
  }

  function clearCleanups() {
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  function copyText(text, btnEl, okLabel) {
    var done = function () {
      if (!btnEl) return;
      var prev = btnEl.textContent;
      btnEl.textContent = okLabel || 'Copiado';
      setTimeout(function () {
        if (btnEl && btnEl.isConnected) btnEl.textContent = prev;
      }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        window.prompt('Copiar:', text);
      });
    } else {
      window.prompt('Copiar:', text);
    }
  }

  function bindEvents(container) {
    var root = container.querySelector('#secAhoRoot');
    var inspector = container.querySelector('#secAhoInspector');
    var monthsWrap = container.querySelector('#secAhoMonths');
    var emptyEl = container.querySelector('#secAhoEmpty');
    var submitPanel = container.querySelector('#secAhoSubmitPanel');
    var submitBtn = container.querySelector('[data-aho-toggle-submit]');
    var gsap = window.gsap;
    var ST = window.ScrollTrigger;
    var localTriggers = [];
    var calib = loadCalib();
    var monthBtns = Array.prototype.slice.call(container.querySelectorAll('[data-aho-goto]'));
    var monthSections = Array.prototype.slice.call(container.querySelectorAll('.sec-aho-month'));
    var filterBtns = Array.prototype.slice.call(container.querySelectorAll('[data-aho-eje]'));
    var hookLinks = Array.prototype.slice.call(container.querySelectorAll('[data-aho-tid]'));
    var defaultInspectorHtml = inspector ? inspector.innerHTML : '';

    function setActiveMonthBtn(slug) {
      state.activeMonth = slug;
      monthBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-aho-goto') === slug);
      });
    }

    function applyFilterInPlace(eje, animate) {
      var doToggle = function () {
        var shownTotal = 0;
        var firstVisibleSlug = null;
        monthSections.forEach(function (sec) {
          var slug = sec.getAttribute('data-aho-month');
          var links = Array.prototype.slice.call(sec.querySelectorAll('[data-aho-tid]'));
          var count = 0;
          links.forEach(function (lnk) {
            var match = eje === 'Todos' || lnk.getAttribute('data-aho-eje') === eje;
            lnk.classList.toggle('is-hidden', !match);
            var gap = sec.querySelector('[data-aho-gap-for="' + lnk.getAttribute('data-aho-tid') + '"]');
            if (gap) gap.classList.toggle('is-hidden', !match);
            if (match) count += 1;
          });
          shownTotal += count;
          sec.style.display = count > 0 ? '' : 'none';
          if (count > 0 && !firstVisibleSlug) firstVisibleSlug = slug;

          var mBtn = container.querySelector('[data-aho-goto="' + slug + '"]');
          if (mBtn) mBtn.style.display = count > 0 ? '' : 'none';
          var mCnt = container.querySelector('[data-aho-mcnt="' + slug + '"]');
          if (mCnt) mCnt.textContent = pad2(count);
          var mKick = container.querySelector('[data-aho-mkicker="' + slug + '"]');
          if (mKick) mKick.textContent = pad2(count) + (count === 1 ? ' nota' : ' notas');
        });

        if (emptyEl) emptyEl.style.display = shownTotal === 0 ? 'block' : 'none';
        defaultInspectorHtml = '<strong>' + pad2(shownTotal) + ' titulares en panorama</strong>Pasá el cursor o tocá cualquiera para abrir su lectura completa.';
        if (inspector) inspector.innerHTML = defaultInspectorHtml;
        if (firstVisibleSlug) setActiveMonthBtn(firstVisibleSlug);
        if (window.POSMO_V2) window.POSMO_V2.refreshMotion();
      };

      if (animate && gsap && monthsWrap && !isReduced()) {
        gsap.to(monthsWrap, {
          opacity: 0,
          duration: 0.12,
          ease: 'power2.in',
          onComplete: function () {
            doToggle();
            gsap.to(monthsWrap, { opacity: 1, duration: 0.2, ease: 'power3.out', clearProps: 'opacity' });
          }
        });
      } else {
        doToggle();
      }
    }

    /* 1. Filtros no destructivos por eje (preservan foco en el botón activo) */
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (isReviewActive()) return;
        var nextEje = btn.getAttribute('data-aho-eje') || 'Todos';
        if (nextEje === state.eje) return;
        audio('click');
        state.eje = nextEje;
        filterBtns.forEach(function (b) {
          var isAct = b === btn;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
        });
        applyFilterInPlace(nextEje, true);
      });
    });

    if (state.eje !== 'Todos') applyFilterInPlace(state.eje, false);

    /* Entrada coreografiada por bloque mensual (Tanda 2) */
    if (monthSections.length && gsap && !isReduced()) {
      gsap.fromTo(monthSections[0],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
      if (ST) {
        monthSections.slice(1).forEach(function (sec) {
          var st = ST.create({
            trigger: sec,
            start: 'top 88%',
            once: true,
            onEnter: function () {
              gsap.fromTo(sec, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' });
            }
          });
          localTriggers.push(st);
        });
      }
    }

    /* 2. Índice lateral de meses -> scroll suave vía POSMO_V2.scrollTo */
    monthBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (isReviewActive()) return;
        var slug = btn.getAttribute('data-aho-goto');
        var sec = container.querySelector('[data-aho-month="' + slug + '"]');
        if (!sec) return;
        audio('click');
        setActiveMonthBtn(slug);
        if (window.POSMO_V2 && typeof window.POSMO_V2.scrollTo === 'function') {
          window.POSMO_V2.scrollTo(sec, { offset: -86, duration: 0.9 });
        } else {
          sec.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });

    /* Seguimiento automático del mes visible al scrollear */
    if (monthSections.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            var sl = entries[i].target.getAttribute('data-aho-month');
            if (sl) setActiveMonthBtn(sl);
            break;
          }
        }
      }, { rootMargin: '-18% 0px -62% 0px', threshold: 0.05 });
      monthSections.forEach(function (s) { io.observe(s); });
      cleanupFns.push(function () { io.disconnect(); });
    }

    /* 3. Titulares inline -> micro-visor + previsualización flotante de portada en hover/focus */
    var previewEl = container.querySelector('#secAhoPreview');
    var prevImg = container.querySelector('#ahoPrevImg');
    var prevStamp = container.querySelector('#ahoPrevStamp');
    var prevPct = container.querySelector('#ahoPrevPct');
    var prevDate = container.querySelector('#ahoPrevDate');
    var prevEje = container.querySelector('#ahoPrevEje');
    var prevCopy = container.querySelector('#ahoPrevCopy');
    var lastHoveredLink = null;

    function positionPreview(clientX, clientY) {
      if (!previewEl || window.innerWidth <= 900) return;
      var pw = 304;
      var ph = previewEl.offsetHeight || 256;
      var pad = 18;
      var x = clientX + 24;
      if (x + pw > window.innerWidth - pad) x = clientX - pw - 24;
      x = Math.max(pad, x);
      var y = clientY - ph * 0.45;
      y = Math.max(72, Math.min(window.innerHeight - ph - pad, y));
      previewEl.style.transform = 'translate3d(' + Math.round(x) + 'px, ' + Math.round(y) + 'px, 0) scale(1)';
    }

    function showInspector(link, ev) {
      if (link !== lastHoveredLink) {
        lastHoveredLink = link;
        audio('hoverRustle');
      }
      var dt = link.getAttribute('data-aho-date') || '';
      var ej = link.getAttribute('data-aho-eje') || '';
      var tg = link.getAttribute('data-aho-tag') || '';
      var est = link.getAttribute('data-aho-estado') || 'maqueta';
      var pct = link.getAttribute('data-aho-pct') || '50';
      var cov = link.getAttribute('data-aho-cover') || '';
      var blurb = link.getAttribute('data-aho-blurb') || '';

      var river = link.closest('.sec-aho-river');
      if (river) river.classList.add('is-hovering');

      if (inspector) {
        inspector.style.opacity = '0.45';
        inspector.innerHTML =
          '<strong>' + esc(dt) + (tg ? ' · ' + esc(tg) : '') + (est === 'maqueta' ? ' · MAQUETA' : '') + '</strong>' +
          esc(ej) + ' · Abrir lectura completa &rarr;';
        requestAnimationFrame(function () { if (inspector) inspector.style.opacity = '1'; });
      }

      if (previewEl && window.innerWidth > 900) {
        if (prevImg && prevImg.getAttribute('src') !== cov) {
          prevImg.style.opacity = '1';
          prevImg.setAttribute('src', cov);
        }
        if (prevStamp) prevStamp.textContent = tg || ej || 'AHORA';
        if (prevPct) prevPct.textContent = pct + '% cambio real';
        if (prevDate) prevDate.textContent = dt + (est === 'maqueta' ? ' · MAQUETA' : '');
        if (prevEje) prevEje.textContent = ej;
        if (prevCopy) prevCopy.textContent = blurb;
        previewEl.classList.add('is-visible');
        if (ev && typeof ev.clientX === 'number') {
          positionPreview(ev.clientX, ev.clientY);
        } else {
          var rect = link.getBoundingClientRect();
          positionPreview(rect.right, rect.top + rect.height / 2);
        }
      }
    }

    function resetInspector(link) {
      lastHoveredLink = null;
      var river = link && link.closest ? link.closest('.sec-aho-river') : null;
      if (river) river.classList.remove('is-hovering');
      if (previewEl) previewEl.classList.remove('is-visible');
      if (inspector) {
        inspector.innerHTML = defaultInspectorHtml;
        inspector.style.opacity = '1';
      }
    }

    hookLinks.forEach(function (link) {
      link.addEventListener('mouseenter', function (e) { showInspector(link, e); });
      link.addEventListener('mousemove', function (e) { positionPreview(e.clientX, e.clientY); });
      link.addEventListener('focusin', function () { showInspector(link, null); });
      link.addEventListener('mouseleave', function () { resetInspector(link); });
      link.addEventListener('focusout', function () { resetInspector(link); });
      link.addEventListener('click', function (e) {
        e.preventDefault();
        if (isReviewActive()) return;
        resetInspector(link);
        var tid = link.getAttribute('data-aho-tid');
        if (tid && window.POSMO_V2 && typeof window.POSMO_V2.openModal === 'function') {
          window.POSMO_V2.openModal(tid, 0);
        }
      });
    });

    /* 4. Botón rail "+ Enviar noticia o dato" y toggle pie sin destruir DOM */
    function setSubmitOpen(next) {
      state.submitOpen = !!next;
      if (submitBtn) submitBtn.setAttribute('aria-expanded', String(state.submitOpen));
      if (submitPanel) {
        submitPanel.classList.toggle('is-open', state.submitOpen);
        if (state.submitOpen && gsap && !isReduced()) {
          gsap.fromTo(submitPanel, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
      }
      if (window.POSMO_V2) window.POSMO_V2.refreshMotion();
    }

    var jumpSub = container.querySelector('[data-aho-jump-submit]');
    if (jumpSub) {
      jumpSub.addEventListener('click', function () {
        if (isReviewActive()) return;
        audio('click');
        setSubmitOpen(true);
        var footer = container.querySelector('#secAhoFooter');
        if (footer) {
          if (window.POSMO_V2 && typeof window.POSMO_V2.scrollTo === 'function') {
            window.POSMO_V2.scrollTo(footer, { offset: -86, duration: 0.9 });
          } else {
            footer.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'start' });
          }
        }
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        if (isReviewActive()) return;
        audio('click');
        setSubmitOpen(!state.submitOpen);
      });
    }

    var copyMailBtn = container.querySelector('[data-aho-copy-mail]');
    if (copyMailBtn) {
      copyMailBtn.addEventListener('click', function () {
        if (isReviewActive()) return;
        audio('click');
        copyText(copyMailBtn.getAttribute('data-aho-copy-mail') || 'hola@posmoderneces.ar', copyMailBtn, 'Mail copiado');
      });
    }

    cleanupFns.push(function () {
      localTriggers.forEach(function (t) { try { t.kill(); } catch (e) {} });
      localTriggers = [];
      if (gsap && monthsWrap) gsap.killTweensOf(monthsWrap);
      if (gsap) gsap.killTweensOf(monthSections);
    });

    /* 6. Calibrador de escala panorámica */
    var calToggle = container.querySelector('#ahoCalibToggle');
    var calPanel = container.querySelector('#ahoCalibPanel');
    if (calToggle && calPanel) {
      calToggle.addEventListener('click', function () {
        if (isReviewActive()) return;
        audio('click');
        state.calibOpen = !state.calibOpen;
        calToggle.classList.toggle('is-open', state.calibOpen);
        calToggle.setAttribute('aria-expanded', String(state.calibOpen));
        calPanel.classList.toggle('is-open', state.calibOpen);
      });
    }

    var sizeRange = container.querySelector('#ahoSizeRange');
    var sizeVal = container.querySelector('#ahoSizeVal');
    if (sizeRange && root) {
      sizeRange.addEventListener('input', function () {
        calib.fontSize = parseInt(sizeRange.value, 10) || DEFAULT_CALIB.fontSize;
        root.style.setProperty('--aho-size', calib.fontSize + 'px');
        if (sizeVal) sizeVal.textContent = calib.fontSize + 'px';
        saveCalib(calib);
      });
    }

    var lhRange = container.querySelector('#ahoLhRange');
    var lhVal = container.querySelector('#ahoLhVal');
    if (lhRange && root) {
      lhRange.addEventListener('input', function () {
        calib.lineHeight = parseFloat(lhRange.value) || DEFAULT_CALIB.lineHeight;
        root.style.setProperty('--aho-lh', calib.lineHeight.toFixed(2));
        if (lhVal) lhVal.textContent = calib.lineHeight.toFixed(2);
        saveCalib(calib);
      });
    }

    var copyCalib = container.querySelector('#ahoCopyCalib');
    if (copyCalib) {
      copyCalib.addEventListener('click', function () {
        if (isReviewActive()) return;
        audio('click');
        var txt = 'Calibración Ahora B&N -> fontSize: ' + calib.fontSize + 'px, lineHeight: ' + calib.lineHeight.toFixed(2);
        copyText(txt, copyCalib, 'Copiado');
      });
    }
  }

  function render(container, data) {
    injectStyles();
    activeContainer = container;
    activeData = data;
    return renderHtml(data);
  }

  function mount(container, data) {
    activeContainer = container;
    activeData = data;
    bindEvents(container, data);
  }

  function unmount() {
    clearCleanups();
    activeContainer = null;
    activeData = null;
  }

  if (window.POSMO_V2 && typeof window.POSMO_V2.registerSection === 'function') {
    window.POSMO_V2.registerSection('ahora', {
      render: render,
      mount: mount,
      unmount: unmount
    });
  }
})();
