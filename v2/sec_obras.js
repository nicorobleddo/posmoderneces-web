/* ============================================================================
   POSMODERNECES — Web v2 Modular · Sección OBRAS (05_WEB/v2/sec_obras.js)
   Layout asimétrico editorial (B&N + Tanda 2):
   - Columna principal izquierda (libre, scroll natural 100%): Archivo completo
     filtrable por eje sin ningún secuestro de rueda.
   - Columna derecha sticky ("ÚLTIMOS"): deslizable 3D compacto en perspectiva
     (1100px, translate3d puro, 540ms expo.out) que captura la rueda únicamente
     cuando el cursor está sobre esa columna.
   - Clic en cualquier obra (Archivo o Últimos) abre la ficha fullscreen 60/40.
   - Cero controles internos públicos (Calibrar retirado).
   ============================================================================ */
(function () {
  'use strict';

  var STYLE_ID = 'v2-style-obras-v3';
  var WHEEL_DUR = 0.54;
  var DEPTH_STEP = 155;

  var SHORT_NAMES = {
    'obra-01-chacarita-ph': 'PH Chacarita',
    'obra-02-tigre-madera': 'Pabellón Tigre',
    'obra-03-villacrespo-866': 'Lote 8,66 m',
    'obra-04-barracas-galpon': 'Galpón Barracas'
  };

  function esc(str) {
    return window.POSMO_V2 ? window.POSMO_V2.escapeHtml(str) : String(str == null ? '' : str);
  }

  function audio(fn, arg) {
    if (window.POSMO_AUDIO && typeof window.POSMO_AUDIO[fn] === 'function') {
      window.POSMO_AUDIO[fn](arg);
    }
  }

  function isReduced() {
    if (window.POSMO_V2 && typeof window.POSMO_V2.isReducedMotion === 'function') {
      return window.POSMO_V2.isReducedMotion();
    }
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function formatCostShort(ft) {
    if (!ft || !ft.costo || ft.costo === 'no informado') return 'Costo: no informado';
    if (typeof ft.costo === 'string') return ft.costo;
    if (!ft.costo.monto || String(ft.costo.monto).toLowerCase() === 'no informado') return 'Costo: no informado';
    return (ft.costo.moneda ? ft.costo.moneda + ' ' : '') + ft.costo.monto;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var old = document.getElementById('v2-style-obras');
    if (old) old.remove();
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '/* === SEC OBRAS v3.0 · ARCHIVO LIBRE + COLUMNA STICKY "ÚLTIMOS" 3D === */',
      '.sec-obr-root {',
      '  display: block;',
      '  width: 100%;',
      '  color: #121211;',
      '}',

      '.sec-obr-head {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: flex-end;',
      '  justify-content: space-between;',
      '  gap: 16px 32px;',
      '  padding-bottom: 20px;',
      '  margin-bottom: 28px;',
      '  border-bottom: 1px solid rgba(18, 18, 17, 0.16);',
      '}',
      '.sec-obr-title {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(32px, 4.2vw, 56px);',
      '  line-height: 0.96;',
      '  letter-spacing: -0.032em;',
      '  color: #121211;',
      '}',
      '.sec-obr-spirit {',
      '  font-size: var(--text-body);',
      '  line-height: 1.48;',
      '  color: #52524D;',
      '  max-width: 54ch;',
      '}',

      /* Layout principal en 2 columnas: Archivo libre (izq) + Columna sticky ÚLTIMOS 3D (der) */
      '.sec-obr-layout {',
      '  display: grid;',
      '  grid-template-columns: minmax(0, 1fr) 380px;',
      '  gap: 32px;',
      '  align-items: start;',
      '}',

      /* COLUMNA IZQUIERDA · ARCHIVO COMPLETO LIBRE */
      '.sec-obr-archive {',
      '  min-width: 0;',
      '}',
      '.sec-obr-masonry-head {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 12px 20px;',
      '  margin-bottom: 22px;',
      '}',
      '.sec-obr-masonry-title {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: clamp(20px, 2vw, 26px);',
      '  line-height: 1;',
      '  letter-spacing: -0.024em;',
      '  color: #121211;',
      '}',
      '.sec-obr-filters {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  gap: 6px;',
      '}',
      '.sec-obr-filter-btn {',
      '  padding: 6px 12px;',
      '  border: 1px solid rgba(18, 18, 17, 0.3);',
      '  border-radius: 0;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out), border-color 150ms var(--ease-out);',
      '}',
      '.sec-obr-filter-btn:hover { border-color: #121211; }',
      '.sec-obr-filter-btn.is-active {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '  border-color: #121211;',
      '}',

      '.sec-obr-masonry-grid {',
      '  display: grid;',
      '  grid-template-columns: repeat(2, minmax(0, 1fr));',
      '  gap: 22px;',
      '  align-items: start;',
      '}',
      '.sec-obr-m-card {',
      '  border: 1px solid #121211;',
      '  background: #FFFFFF;',
      '  cursor: pointer;',
      '  overflow: hidden;',
      '  min-width: 0;',
      '  transition: transform 220ms var(--ease-out), box-shadow 220ms var(--ease-out);',
      '}',
      '.sec-obr-m-card:hover {',
      '  transform: translateY(-3px);',
      '  box-shadow: 0 16px 36px rgba(18, 18, 17, 0.12);',
      '}',
      '.sec-obr-m-media {',
      '  width: 100%;',
      '  background: #121211;',
      '  border-bottom: 1px solid #121211;',
      '  overflow: hidden;',
      '}',
      '.sec-obr-m-media.r-45 { aspect-ratio: 4 / 5; }',
      '.sec-obr-m-media.r-11 { aspect-ratio: 1 / 1; }',
      '.sec-obr-photo {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  display: block;',
      '  color: transparent;',
      '  font-size: 0;',
      '  filter: grayscale(100%) contrast(1.06);',
      '  transition: transform 320ms var(--ease-out);',
      '}',
      '.sec-obr-m-card:hover .sec-obr-photo { transform: scale(1.03); }',
      '.sec-obr-m-body { padding: 16px 18px 18px; }',
      '.sec-obr-m-meta {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.04em;',
      '  color: #52524D;',
      '  margin-bottom: 8px;',
      '}',
      '.sec-obr-m-title {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: 19px;',
      '  line-height: 1.08;',
      '  letter-spacing: -0.02em;',
      '  color: #121211;',
      '  margin-bottom: 6px;',
      '}',
      '.sec-obr-m-sub {',
      '  font-size: 13px;',
      '  color: #52524D;',
      '  margin-bottom: 12px;',
      '}',
      '.sec-obr-m-foot {',
      '  padding-top: 10px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.14);',
      '  display: flex;',
      '  justify-content: space-between;',
      '  align-items: baseline;',
      '  gap: 8px;',
      '  font-size: 12px;',
      '}',
      '.sec-obr-card-dato {',
      '  font-weight: 600;',
      '  color: #121211;',
      '  white-space: nowrap;',
      '  overflow: hidden;',
      '  text-overflow: ellipsis;',
      '}',
      '.sec-obr-card-dato.is-uninformed {',
      '  font-weight: 400;',
      '  font-style: italic;',
      '  color: #52524D;',
      '}',
      '.sec-obr-open-link {',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  color: #121211;',
      '  text-decoration: underline;',
      '  text-underline-offset: 3px;',
      '  flex-shrink: 0;',
      '}',

      /* COLUMNA DERECHA STICKY · "ÚLTIMOS" CON DESLIZABLE 3D COMPACTO */
      '.sec-obr-latest {',
      '  position: sticky;',
      '  top: calc(var(--topbar-h) + 18px);',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 12px;',
      '  border: 1px solid #121211;',
      '  background: #FAF9F6;',
      '  padding: 16px;',
      '}',
      '.sec-obr-latest-head {',
      '  display: flex;',
      '  align-items: baseline;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  padding-bottom: 10px;',
      '  border-bottom: 1px solid rgba(18, 18, 17, 0.16);',
      '}',
      '.sec-obr-latest-kicker {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: 14px;',
      '  letter-spacing: 0.08em;',
      '  text-transform: uppercase;',
      '  color: #121211;',
      '}',
      '.sec-obr-latest-count {',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  color: #52524D;',
      '  font-variant-numeric: tabular-nums;',
      '}',
      '.sec-obr-latest-count strong {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: 16px;',
      '  color: #121211;',
      '}',

      /* Escenario 3D compacto dentro de la columna ÚLTIMOS */
      '.sec-obr-corridor {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 400px;',
      '  perspective: 1100px;',
      '  perspective-origin: 50% 42%;',
      '  overflow: hidden;',
      '  border: 1px solid rgba(18, 18, 17, 0.18);',
      '  background: #F3F2ED;',
      '  user-select: none;',
      '  touch-action: pan-y;',
      '}',
      '.sec-obr-axis-v {',
      '  position: absolute;',
      '  top: 0; bottom: 0; left: 50%;',
      '  width: 1px;',
      '  background: rgba(18, 18, 17, 0.08);',
      '  pointer-events: none;',
      '}',
      '.sec-obr-stage {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 100%;',
      '  transform-style: preserve-3d;',
      '}',

      '.sec-obr-card {',
      '  position: absolute;',
      '  left: 16px;',
      '  right: 16px;',
      '  top: 50%;',
      '  height: 316px;',
      '  margin-top: -158px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  background: #FFFFFF;',
      '  border: 1px solid #121211;',
      '  color: #121211;',
      '  overflow: hidden;',
      '  will-change: transform, opacity;',
      '  transform-origin: center center;',
      '  cursor: pointer;',
      '  box-shadow: 0 18px 36px rgba(18, 18, 17, 0.12);',
      '}',
      '.sec-obr-card.is-active {',
      '  box-shadow: 0 22px 44px rgba(18, 18, 17, 0.18);',
      '}',
      '.sec-obr-card-media {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 164px;',
      '  flex-shrink: 0;',
      '  background: #121211;',
      '  border-bottom: 1px solid #121211;',
      '  overflow: hidden;',
      '}',
      '.sec-obr-card.is-active:hover .sec-obr-photo { transform: scale(1.03); }',
      '.sec-obr-card-body {',
      '  padding: 12px 14px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  justify-content: space-between;',
      '  flex: 1;',
      '  min-height: 0;',
      '  gap: 6px;',
      '}',
      '.sec-obr-card-kicker {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.05em;',
      '  text-transform: uppercase;',
      '  color: #52524D;',
      '}',
      '.sec-obr-card-title {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '  font-size: 16px;',
      '  line-height: 1.08;',
      '  letter-spacing: -0.022em;',
      '  color: #121211;',
      '  margin-top: 4px;',
      '}',
      '.sec-obr-card-foot {',
      '  padding-top: 8px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.14);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  font-size: 11.5px;',
      '}',

      /* Barra de progreso + índice compacto + controles de la columna ÚLTIMOS */
      '.sec-obr-rail {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 2px;',
      '  background: rgba(18, 18, 17, 0.14);',
      '}',
      '.sec-obr-rail-fill {',
      '  position: absolute;',
      '  top: 0; left: 0; bottom: 0;',
      '  width: 0%;',
      '  background: #121211;',
      '}',
      '.sec-obr-idx-list {',
      '  display: grid;',
      '  grid-template-columns: repeat(2, minmax(0, 1fr));',
      '  gap: 4px 10px;',
      '}',
      '.sec-obr-idx-btn {',
      '  background: transparent;',
      '  border: none;',
      '  text-align: left;',
      '  padding: 4px 0;',
      '  cursor: pointer;',
      '  color: #52524D;',
      '  display: flex;',
      '  align-items: baseline;',
      '  gap: 6px;',
      '  min-width: 0;',
      '  transition: color 150ms var(--ease-out);',
      '}',
      '.sec-obr-idx-btn:hover,',
      '.sec-obr-idx-btn.is-active { color: #121211; }',
      '.sec-obr-idx-num {',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  opacity: 0.65;',
      '  flex-shrink: 0;',
      '}',
      '.sec-obr-idx-btn.is-active .sec-obr-idx-num { opacity: 1; }',
      '.sec-obr-idx-name {',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  white-space: nowrap;',
      '  overflow: hidden;',
      '  text-overflow: ellipsis;',
      '}',
      '.sec-obr-idx-btn.is-active .sec-obr-idx-name {',
      '  font-family: var(--font-display);',
      '  font-weight: 800;',
      '}',

      '.sec-obr-latest-foot {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  padding-top: 8px;',
      '  border-top: 1px solid rgba(18, 18, 17, 0.14);',
      '}',
      '.sec-obr-latest-hint {',
      '  font-size: 11px;',
      '  color: #52524D;',
      '}',
      '.sec-obr-guide-nav {',
      '  display: inline-flex;',
      '  gap: 6px;',
      '}',
      '.sec-obr-nav-btn {',
      '  width: 34px;',
      '  height: 30px;',
      '  border: 1px solid #121211;',
      '  background: #FFFFFF;',
      '  color: #121211;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out);',
      '}',
      '.sec-obr-nav-btn:hover:not(:disabled) {',
      '  background: #121211;',
      '  color: #FFFFFF;',
      '}',
      '.sec-obr-nav-btn:disabled {',
      '  opacity: 0.32;',
      '  cursor: not-allowed;',
      '}',

      /* Responsivo: en tablet/móvil queda solo el Archivo libre sin duplicar obras */
      '@media (max-width: 1080px) {',
      '  .sec-obr-layout { grid-template-columns: minmax(0, 1fr); }',
      '  .sec-obr-latest { display: none; }',
      '}',
      '@media (max-width: 767px) {',
      '  .sec-obr-masonry-grid { grid-template-columns: 1fr; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  var cleanupFns = [];

  function render(container, data) {
    injectStyles();
    var obras = (data && Array.isArray(data.items) ? data.items : []).filter(function (it) {
      return it.tipo === 'obra';
    });

    var ejesMap = {};
    obras.forEach(function (o) { if (o.eje) ejesMap[o.eje] = true; });
    var ejes = ['Todas'].concat(Object.keys(ejesMap));

    var cardsHtml = obras.map(function (ob, idx) {
      var img = ob.slides && ob.slides[0] && ob.slides[0].src ? ob.slides[0].src : '';
      var num = String(idx + 1).padStart(2, '0');
      var costStr = formatCostShort(ob.fichaTecnica);
      var isUninf = /no informado/i.test(costStr);
      return [
        '<article class="sec-obr-card' + (idx === 0 ? ' is-active' : '') + '" role="button" data-obr-card="' + idx + '" data-item-id="' + esc(ob.id) + '" tabindex="0">',
        '  <div class="sec-obr-card-media">',
        '    <img class="sec-obr-photo" src="' + esc(img) + '" alt="' + esc(ob.titulo) + '" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity=\'0\'" />',
        '  </div>',
        '  <div class="sec-obr-card-body">',
        '    <div>',
        '      <div class="sec-obr-card-kicker">',
        '        <span>' + num + ' · ' + esc(ob.eje || 'Obras') + '</span>',
                 ob.estado === 'maqueta' ? '<span>MAQUETA</span>' : '<span></span>',
        '      </div>',
        '      <h3 class="sec-obr-card-title" data-edit-path="items.' + esc(ob.id) + '.titulo">' + esc(ob.titulo) + '</h3>',
        '    </div>',
        '    <div class="sec-obr-card-foot">',
        '      <span class="sec-obr-card-dato' + (isUninf ? ' is-uninformed' : '') + '">' + esc(costStr) + '</span>',
        '      <span class="sec-obr-open-link">Ver ficha</span>',
        '    </div>',
        '  </div>',
        '</article>'
      ].join('');
    }).join('');

    var guideItemsHtml = obras.map(function (ob, idx) {
      var num = String(idx + 1).padStart(2, '0');
      var label = SHORT_NAMES[ob.id] || ob.titulo;
      return [
        '<button type="button" class="sec-obr-idx-btn' + (idx === 0 ? ' is-active' : '') + '" data-obr-jump="' + idx + '">',
        '  <span class="sec-obr-idx-num">' + num + '</span>',
        '  <span class="sec-obr-idx-name">' + esc(label) + '</span>',
        '</button>'
      ].join('');
    }).join('');

    var masonryCardsHtml = obras.map(function (ob, idx) {
      var img = ob.slides && ob.slides[0] && ob.slides[0].src ? ob.slides[0].src : '';
      var num = String(idx + 1).padStart(2, '0');
      var rCls = ob.ratio === '11' ? 'r-11' : 'r-45';
      var costStr = formatCostShort(ob.fichaTecnica);
      var isUninf = /no informado/i.test(costStr);
      return [
        '<article class="sec-obr-m-card" role="button" data-obr-mcard data-eje="' + esc(ob.eje || '') + '" data-item-id="' + esc(ob.id) + '" tabindex="0">',
        '  <div class="sec-obr-m-media ' + rCls + '">',
        '    <img class="sec-obr-photo" src="' + esc(img) + '" alt="' + esc(ob.titulo) + '" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity=\'0\'" />',
        '  </div>',
        '  <div class="sec-obr-m-body">',
        '    <div class="sec-obr-m-meta"><span>' + num + ' · ' + esc(ob.eje || 'Obras') + '</span>' + (ob.estado === 'maqueta' ? '<span>MAQUETA</span>' : '') + '</div>',
        '    <h3 class="sec-obr-m-title" data-edit-path="items.' + esc(ob.id) + '.titulo">' + esc(ob.titulo) + '</h3>',
        '    <p class="sec-obr-m-sub" data-edit-path="items.' + esc(ob.id) + '.subtitulo">' + esc(ob.subtitulo || '') + '</p>',
        '    <div class="sec-obr-m-foot">',
        '      <span class="sec-obr-card-dato' + (isUninf ? ' is-uninformed' : '') + '">' + esc(costStr) + '</span>',
        '      <span class="sec-obr-open-link">Ver ficha</span>',
        '    </div>',
        '  </div>',
        '</article>'
      ].join('');
    }).join('');

    container.innerHTML = [
      '<div class="sec-obr-root" id="secObrRoot">',
      '  <header class="sec-obr-head">',
      '    <h1 class="sec-obr-title" data-edit-path="meta.ui.obrasTitle">' + esc((data && data.meta && data.meta.ui && data.meta.ui.obrasTitle) || 'Obras') + '</h1>',
      '    <p class="sec-obr-spirit" data-edit-path="meta.ui.obrasLead">' + esc((data && data.meta && data.meta.ui && data.meta.ui.obrasLead) || 'Proyectos y obras construidas que atraviesan preguntas del presente: qué resolvieron, qué resignaron y qué notas nos dejan para el oficio.') + '</p>',
      '  </header>',

      '  <div class="sec-obr-layout">',
      '    <section class="sec-obr-archive" id="obrMasonrySec" aria-label="Archivo completo de obras">',
      '      <div class="sec-obr-masonry-head">',
      '        <h2 class="sec-obr-masonry-title">Archivo completo</h2>',
      '        <div class="sec-obr-filters" id="obrFilters" role="group" aria-label="Filtrar obras por eje">',
               ejes.map(function (e, i) {
                 return '<button type="button" class="sec-obr-filter-btn' + (i === 0 ? ' is-active' : '') + '" data-obr-filter="' + esc(e) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(e) + '</button>';
               }).join(''),
      '        </div>',
      '      </div>',
      '      <div class="sec-obr-masonry-grid" id="obrMasonryGrid">',
             masonryCardsHtml,
      '      </div>',
      '      <div class="sec-obr-empty" id="obrEmptyMsg" style="display:none;padding:24px;border:1px solid rgba(18,18,17,0.2);font-size:14px;">No hay obras cargadas para este eje todavía.</div>',
      '    </section>',

      '    <aside class="sec-obr-latest" id="obrLatestCol" aria-label="Últimas obras publicadas">',
      '      <div class="sec-obr-latest-head">',
      '        <span class="sec-obr-latest-kicker">Últimos</span>',
      '        <span class="sec-obr-latest-count"><strong id="obrCount">01</strong> / ' + String(obras.length).padStart(2, '0') + '</span>',
      '      </div>',

      '      <div class="sec-obr-corridor" id="obrCorridor">',
      '        <div class="sec-obr-axis-v" aria-hidden="true"></div>',
      '        <div class="sec-obr-stage" id="obrStage">',
               cardsHtml,
      '        </div>',
      '      </div>',

      '      <div class="sec-obr-rail" aria-hidden="true"><div class="sec-obr-rail-fill" id="obrRailFill"></div></div>',

      '      <div class="sec-obr-idx-list">',
             guideItemsHtml,
      '      </div>',

      '      <div class="sec-obr-latest-foot">',
      '        <span class="sec-obr-latest-hint">Rueda sobre la pila</span>',
      '        <div class="sec-obr-guide-nav">',
      '          <button type="button" class="sec-obr-nav-btn" id="obrPrev" aria-label="Obra anterior">&uarr;</button>',
      '          <button type="button" class="sec-obr-nav-btn" id="obrNext" aria-label="Obra siguiente">&darr;</button>',
      '        </div>',
      '      </div>',
      '    </aside>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function mount(container) {
    unmount();

    var root = container.querySelector('#secObrRoot');
    if (!root) return;

    var gsap = window.gsap;
    var corridor = root.querySelector('#obrCorridor');
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-obr-card]'));
    var jumpBtns = Array.prototype.slice.call(root.querySelectorAll('[data-obr-jump]'));
    var countEl = root.querySelector('#obrCount');
    var railFill = root.querySelector('#obrRailFill');
    var prevBtn = root.querySelector('#obrPrev');
    var nextBtn = root.querySelector('#obrNext');
    var total = cards.length;
    if (!total) return;

    var anim = { progress: 0 };
    var targetIdx = 0;
    var wheelAccum = 0;
    var lastStepAt = 0;
    var wheelDecayTimer = null;
    var activeTween = null;
    var localTriggers = [];

    function isCompact() {
      return window.innerWidth <= 1080;
    }

    function layoutCards() {
      var p = anim.progress;
      var maxIdx = Math.max(1, total - 1);
      var pct = Math.max(0, Math.min(100, (p / maxIdx) * 100));
      if (railFill) railFill.style.width = pct.toFixed(1) + '%';

      if (isCompact()) return;

      cards.forEach(function (card, idx) {
        var rel = idx - p;
        var z;
        var op;
        var ty;

        if (rel >= 0) {
          z = -rel * DEPTH_STEP;
          op = Math.max(0, 1 - rel * 0.36);
          ty = -rel * 24;
        } else {
          var back = Math.min(1, Math.abs(rel) / 0.72);
          z = back * 95;
          op = Math.max(0, 1 - back);
          ty = Math.abs(rel) * 34;
        }

        var zIdx = Math.round(60 - Math.abs(rel) * 14);
        var active = Math.abs(rel) < 0.38;
        card.style.transform = 'translate3d(0, ' + ty.toFixed(1) + 'px, ' + z.toFixed(1) + 'px)';
        card.style.opacity = op.toFixed(3);
        card.style.zIndex = String(zIdx);
        card.style.pointerEvents = op > 0.18 ? 'auto' : 'none';
        card.classList.toggle('is-active', active);
      });
    }

    function syncControls() {
      if (countEl) countEl.textContent = String(targetIdx + 1).padStart(2, '0');
      jumpBtns.forEach(function (b, idx) {
        b.classList.toggle('is-active', idx === targetIdx);
      });
      if (prevBtn) prevBtn.disabled = targetIdx <= 0;
      if (nextBtn) nextBtn.disabled = targetIdx >= total - 1;
    }

    function goTo(idx, silent) {
      var clamped = Math.max(0, Math.min(total - 1, idx));
      if (clamped === targetIdx && Math.abs(anim.progress - clamped) < 0.01) return;
      targetIdx = clamped;
      syncControls();
      if (!silent) audio('tick');

      if (activeTween) { try { activeTween.kill(); } catch (e) {} activeTween = null; }
      if (gsap && !isReduced()) {
        activeTween = gsap.to(anim, {
          progress: targetIdx,
          duration: WHEEL_DUR,
          ease: 'expo.out',
          overwrite: true,
          onUpdate: layoutCards,
          onComplete: function () { activeTween = null; }
        });
      } else {
        anim.progress = targetIdx;
        layoutCards();
      }
    }

    /* Rueda aislada estrictamente dentro de la columna ÚLTIMOS (cero bloqueo del archivo) */
    function onWheel(e) {
      if (isCompact()) return;
      var dy = e.deltaY;
      if (Math.abs(dy) < 2) return;
      if ((targetIdx === total - 1 && dy > 0) || (targetIdx === 0 && dy < 0)) {
        return; // libera al scroll natural en extremos
      }
      e.preventDefault();
      e.stopPropagation();

      clearTimeout(wheelDecayTimer);
      wheelDecayTimer = setTimeout(function () { wheelAccum *= 0.85; }, 90);

      var now = Date.now();
      if (now - lastStepAt < 140) return;

      if ((wheelAccum > 0 && dy < 0) || (wheelAccum < 0 && dy > 0)) wheelAccum = 0;
      wheelAccum += dy;
      if (Math.abs(wheelAccum) >= 30) {
        var dir = wheelAccum > 0 ? 1 : -1;
        wheelAccum = 0;
        lastStepAt = now;
        goTo(targetIdx + dir);
      }
    }

    if (corridor) {
      corridor.addEventListener('wheel', onWheel, { passive: false });
      cleanupFns.push(function () { corridor.removeEventListener('wheel', onWheel); });
    }

    var stageEl = root.querySelector('#obrStage');
    var onStageFocusIn = function (e) {
      if (isCompact()) return;
      var card = e.target && e.target.closest ? e.target.closest('[data-obr-card]') : null;
      if (!card) return;
      var idx = parseInt(card.getAttribute('data-obr-card'), 10);
      if (!isNaN(idx) && idx !== targetIdx) goTo(idx);
    };
    if (stageEl) {
      stageEl.addEventListener('focusin', onStageFocusIn);
      cleanupFns.push(function () { stageEl.removeEventListener('focusin', onStageFocusIn); });
    }

    jumpBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        audio('click');
        goTo(parseInt(btn.getAttribute('data-obr-jump'), 10) || 0, true);
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(targetIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(targetIdx + 1); });

    function activateCard(card, idx, inLatest) {
      if (inLatest && !isCompact() && idx !== targetIdx) {
        goTo(idx);
        return;
      }
      var id = card.getAttribute('data-item-id');
      if (id && window.POSMO_V2) window.POSMO_V2.openModal(id, 0);
    }

    cards.forEach(function (card, idx) {
      card.addEventListener('click', function () { activateCard(card, idx, true); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateCard(card, idx, true);
        }
      });
    });

    var mCards = Array.prototype.slice.call(root.querySelectorAll('[data-obr-mcard]'));
    mCards.forEach(function (card) {
      card.addEventListener('click', function () { activateCard(card, 0, false); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateCard(card, 0, false);
        }
      });
    });

    var masonryGrid = root.querySelector('#obrMasonryGrid');
    if (masonryGrid && mCards.length && gsap && !isReduced()) {
      gsap.fromTo(mCards,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.34, stagger: 0.045, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }

    var filterBtns = Array.prototype.slice.call(root.querySelectorAll('[data-obr-filter]'));
    var emptyMsg = root.querySelector('#obrEmptyMsg');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        audio('click');
        var eje = btn.getAttribute('data-obr-filter');
        filterBtns.forEach(function (b) {
          var isAct = b === btn;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
        });
        var applyFilter = function () {
          var shown = 0;
          mCards.forEach(function (mc) {
            var show = eje === 'Todas' || mc.getAttribute('data-eje') === eje;
            mc.style.display = show ? '' : 'none';
            if (show) shown += 1;
          });
          if (emptyMsg) emptyMsg.style.display = shown === 0 ? 'block' : 'none';
          if (window.POSMO_V2) window.POSMO_V2.refreshMotion();
        };
        if (gsap && masonryGrid && !isReduced()) {
          gsap.to(masonryGrid, {
            opacity: 0,
            duration: 0.13,
            ease: 'power2.in',
            onComplete: function () {
              applyFilter();
              gsap.to(masonryGrid, { opacity: 1, duration: 0.18, ease: 'power2.out', clearProps: 'opacity' });
            }
          });
        } else {
          applyFilter();
        }
      });
    });

    var onResize = function () { layoutCards(); };
    window.addEventListener('resize', onResize);
    cleanupFns.push(function () {
      window.removeEventListener('resize', onResize);
      clearTimeout(wheelDecayTimer);
      if (activeTween) { try { activeTween.kill(); } catch (e) {} activeTween = null; }
      localTriggers.forEach(function (t) { try { t.kill(); } catch (e) {} });
      localTriggers = [];
      if (gsap) {
        gsap.killTweensOf(mCards);
        if (masonryGrid) gsap.killTweensOf(masonryGrid);
      }
    });

    syncControls();
    layoutCards();
  }

  function unmount() {
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  if (window.POSMO_V2 && typeof window.POSMO_V2.registerSection === 'function') {
    window.POSMO_V2.registerSection('obras', {
      render: render,
      mount: mount,
      unmount: unmount
    });
  }
})();
