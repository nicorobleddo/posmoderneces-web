/* ============================================================================
   POSMODERNECES — Web V2 Modular · Secciones 'voces' y 'tesis'
   Archivo: 05_WEB/v2/sec_voces_tesis.js
   Referente estético: counter-forms.com (grilla editorial modular asimétrica,
   bloques planos #FFFFFF / #FAF9F6 con filetes 1px, encabezados técnicos 13px
   en mayúsculas y acentos geométricos puntuales en paleta oficial WCAG 2.1 AA).
   ============================================================================ */

(function () {
  'use strict';

  const STYLE_ID = 'v2-style-voces-tesis';
  const HIPOTESIS_STORAGE_KEY = 'posmo_v2_hipotesis_v1';

  const api = () => window.POSMO_V2 || null;

  function esc(str) {
    const a = api();
    if (a && typeof a.escapeHtml === 'function') return a.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isRev() {
    const a = api();
    return Boolean(a && typeof a.isReviewOn === 'function' && a.isReviewOn());
  }

  function findItem(data, id) {
    if (!data || !Array.isArray(data.items)) return null;
    return data.items.find(it => it.id === id) || null;
  }

  function formatUsd(val) {
    const n = Math.round(Number(val) || 0);
    return 'USD ' + n.toLocaleString('es-AR');
  }

  function formatDecimal(val) {
    const n = Number(val) || 0;
    return n.toFixed(1).replace('.', ',');
  }

  function loadHipotesisVotes() {
    try {
      const raw = localStorage.getItem(HIPOTESIS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveHipotesisVotes(votes) {
    try {
      localStorage.setItem(HIPOTESIS_STORAGE_KEY, JSON.stringify(votes || {}));
    } catch (e) {}
  }

  /* ==========================================================================
     INYECCIÓN ÚNICA DE ESTILOS (.sec-voc-* y .sec-tes-*)
     ========================================================================== */
  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
/* ----------------------------------------------------------------------------
   SISTEMA COMÚN COUNTER-FORMS PARA VOCES Y TESIS
   ---------------------------------------------------------------------------- */
.sec-voc-wrap,
.sec-tes-wrap {
  display: flex;
  flex-direction: column;
  gap: 36px;
  min-width: 0;
  max-width: 100%;
}

.sec-voc-wrap > *,
.sec-tes-wrap > * {
  min-width: 0;
}

.sec-voc-head,
.sec-tes-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 24px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--hairline);
}

.sec-voc-head-copy,
.sec-tes-head-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sec-voc-kicker,
.sec-tes-kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--hairline);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

.sec-voc-kicker-dark,
.sec-tes-kicker-dark {
  border-bottom-color: rgba(250, 249, 246, 0.22);
  color: #C9C8C0;
}

.sec-voc-kicker-yellow,
.sec-tes-kicker-yellow {
  border-bottom-color: rgba(18, 18, 17, 0.24);
  color: #121211;
}

/* Círculo geométrico Bermellón estilo counter-forms (texto #121211 WCAG AA) */
.sec-voc-circle-cta {
  width: 158px;
  height: 158px;
  border-radius: 50%;
  border: none;
  background: var(--vermilion);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.32;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 6px;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 180ms var(--ease-out), background-color 180ms var(--ease-out), color 180ms var(--ease-out);
}

.sec-voc-circle-cta:hover {
  transform: scale(1.04);
  background: var(--ink);
  color: var(--bone);
}

.sec-voc-circle-cta-strong {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  letter-spacing: -0.02em;
  line-height: 1.05;
}

/* ============================================================================
   SECCIÓN VOCES (.sec-voc-*)
   ============================================================================ */

/* Bloque protagonista: Entrevista #001 Ariel Jacubovich */
.sec-voc-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.14fr);
  gap: 20px;
  align-items: stretch;
}

.sec-voc-hero-left {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sec-voc-plane {
  background: var(--bone);
  color: var(--ink);
  border: 1px solid var(--hairline);
  padding: 22px 24px 24px;
  min-width: 0;
  overflow-wrap: break-word;
}

.sec-voc-plane-white {
  background: var(--bg);
}

.sec-voc-plane-dark {
  background: var(--ink);
  color: #FAF9F6;
  border: 1px solid rgba(250, 249, 246, 0.18);
}

.sec-voc-hero-visual {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.sec-voc-hero-photo-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--ink);
  overflow: hidden;
  border: 1px solid var(--hairline);
}

.sec-voc-hero-photo-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.sec-voc-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: var(--vermilion);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8px;
  line-height: 1.08;
}

.sec-voc-stamp-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  letter-spacing: -0.02em;
}

.sec-voc-stamp-sub {
  font-size: var(--text-sm);
  font-weight: 600;
}

.sec-voc-caption {
  font-size: var(--text-sm);
  color: var(--muted);
  line-height: 1.42;
}

/* Banda obligatoria de transparencia AJOA (bloque plano Carbón estilo counter-forms) */
.sec-voc-conflict {
  background: var(--ink);
  color: #FAF9F6;
  border: 1px solid var(--ink);
  padding: 20px 24px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sec-voc-conflict-title {
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--yellow);
}

.sec-voc-conflict p {
  font-size: var(--text-body);
  line-height: 1.52;
  color: #FAF9F6;
  max-width: 62ch;
}

.sec-voc-conflict-rev {
  font-size: var(--text-sm);
  line-height: 1.44;
  color: #C9C8C0;
  padding-top: 10px;
  border-top: 1px solid rgba(250, 249, 246, 0.18);
}

/* Columna derecha: titular + agenda de 5 actos */
.sec-voc-hero-right {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.sec-voc-hero-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(26px, 3.1vw, 44px);
  line-height: 0.98;
  letter-spacing: -0.03em;
  color: var(--ink);
  margin-bottom: 12px;
}

.sec-voc-hero-bajada {
  font-size: var(--text-body);
  line-height: 1.56;
  color: var(--muted);
  max-width: 62ch;
}

.sec-voc-acts {
  margin-top: 18px;
  border-top: 1px solid var(--hairline);
}

.sec-voc-act-row {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 12px 0;
  border-bottom: 1px solid var(--hairline);
  font-size: var(--text-body);
  line-height: 1.5;
}

.sec-voc-act-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.sec-voc-hero-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 16px;
}

.sec-voc-note {
  font-size: var(--text-sm);
  color: var(--muted);
}

/* Encabezado de sub-bandas en Voces */
.sec-voc-band-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding-top: 28px;
  border-top: 1px solid var(--hairline);
}

.sec-voc-band-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(22px, 2.6vw, 34px);
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.sec-voc-band-sub {
  font-size: var(--text-body);
  color: var(--muted);
  margin-top: 6px;
  max-width: 60ch;
}

/* Muro de Caras y Citas (grilla asimétrica 12 columnas estilo counter-forms) */
.sec-voc-wall {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
}

.sec-voc-face {
  background: var(--bone);
  color: var(--ink);
  border: 1px solid var(--hairline);
  padding: 20px 22px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.sec-voc-face-dark {
  background: var(--ink);
  color: #FAF9F6;
  border-color: var(--ink);
}

.sec-voc-face-white {
  background: var(--bg);
}

.sec-voc-face-yellow {
  background: var(--yellow);
  color: var(--ink);
  border-color: rgba(18, 18, 17, 0.22);
}

.sec-voc-span-7 { grid-column: span 7; }
.sec-voc-span-6 { grid-column: span 6; }
.sec-voc-span-5 { grid-column: span 5; }

.sec-voc-face-split {
  display: grid;
  grid-template-columns: minmax(170px, 0.78fr) minmax(0, 1.22fr);
  gap: 20px;
  align-items: stretch;
  flex: 1;
}

.sec-voc-face-split-rev {
  grid-template-columns: minmax(0, 1.22fr) minmax(170px, 0.78fr);
}

.sec-voc-face-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

.sec-voc-portrait {
  width: 100%;
  height: 100%;
  min-height: 250px;
  max-height: 330px;
  overflow: hidden;
  background: #1A1A18;
  border: 1px solid rgba(18, 18, 17, 0.14);
}

.sec-voc-face-dark .sec-voc-portrait {
  border-color: rgba(250, 249, 246, 0.22);
}

.sec-voc-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
}

.sec-voc-quote-col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.sec-voc-quote {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: clamp(19px, 1.85vw, 24px);
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: inherit;
}

.sec-voc-quote-compact {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: var(--text-h);
  line-height: 1.38;
  letter-spacing: -0.01em;
}

.sec-voc-person {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--hairline);
}

.sec-voc-face-dark .sec-voc-person {
  border-top-color: rgba(250, 249, 246, 0.22);
}

.sec-voc-face-yellow .sec-voc-person {
  border-top-color: rgba(18, 18, 17, 0.24);
}

.sec-voc-person-name {
  font-size: var(--text-h);
  font-weight: 600;
  color: inherit;
}

.sec-voc-person-role {
  font-size: var(--text-sm);
  color: var(--muted);
}

.sec-voc-face-dark .sec-voc-person-role {
  color: #C9C8C0;
}

.sec-voc-face-yellow .sec-voc-person-role {
  color: #121211;
}

/* Artículos firmados y conversaciones */
.sec-voc-articles {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 20px;
}

.sec-voc-article {
  background: var(--bone);
  border: 1px solid var(--hairline);
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.sec-voc-article-alt {
  background: var(--bg);
}

.sec-voc-article-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(22px, 2.2vw, 31px);
  line-height: 1.04;
  letter-spacing: -0.025em;
  color: var(--ink);
  margin-bottom: 12px;
}

.sec-voc-article-media {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--hairline);
  background: var(--ink);
  margin-bottom: 16px;
}

.sec-voc-article-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.sec-voc-pullquote {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  line-height: 1.28;
  letter-spacing: -0.02em;
  color: var(--ink);
  padding: 12px 0 12px 16px;
  border-left: 3px solid var(--vermilion);
  margin: 14px 0;
}

.sec-voc-article-bajada {
  font-size: var(--text-body);
  line-height: 1.56;
  color: var(--muted);
  max-width: 62ch;
}

.sec-voc-article-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid var(--hairline);
}

/* ============================================================================
   SECCIÓN TESIS (.sec-tes-*)
   ============================================================================ */

/* Índice lateral de navegación interna en encabezado de Tesis */
.sec-tes-index {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 260px;
  padding: 14px 16px;
  background: var(--bone);
  border: 1px solid var(--hairline);
}

.sec-tes-index-label {
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  padding-bottom: 8px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--hairline);
}

.sec-tes-index-btn {
  border: none;
  background: transparent;
  text-align: left;
  padding: 5px 0;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--ink);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  transition: color 150ms var(--ease-out);
}

.sec-tes-index-btn:hover {
  color: var(--cobalt);
}

.sec-tes-index-meta {
  font-weight: 400;
  color: var(--muted);
  flex-shrink: 0;
}

/* Bloque 1: Hipótesis a 5 años (pieza real v1.0) */
.sec-tes-hip-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sec-tes-hip-spread {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.78fr);
  gap: 20px;
  align-items: stretch;
}

.sec-tes-hip-main {
  background: var(--bone);
  border: 1px solid var(--hairline);
  padding: 26px 28px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sec-tes-hip-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(28px, 3.4vw, 48px);
  line-height: 0.96;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.sec-tes-prose {
  font-size: var(--text-body);
  line-height: 1.62;
  color: var(--ink);
  max-width: 65ch;
}

.sec-tes-prose-muted {
  color: var(--muted);
}

.sec-tes-statement {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(17px, 1.55vw, 21px);
  line-height: 1.28;
  letter-spacing: -0.02em;
  color: var(--ink);
  padding: 14px 0 14px 18px;
  border-left: 4px solid var(--vermilion);
  max-width: 58ch;
}

.sec-tes-hip-refute {
  background: var(--yellow);
  color: var(--ink);
  border: 1px solid rgba(18, 18, 17, 0.22);
  padding: 26px 24px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.sec-tes-refute-text {
  font-size: var(--text-body);
  line-height: 1.58;
  color: var(--ink);
}

.sec-tes-tally-box {
  padding-top: 16px;
  border-top: 1px solid rgba(18, 18, 17, 0.24);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sec-tes-tally-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  font-size: var(--text-sm);
  font-weight: 600;
}

.sec-tes-tally-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  font-variant-numeric: tabular-nums;
}

.sec-tes-reset-btn {
  align-self: flex-start;
  border: 1px solid var(--ink);
  background: transparent;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  padding: 6px 12px;
  cursor: pointer;
  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out);
}

.sec-tes-reset-btn:hover {
  background: var(--ink);
  color: var(--bone);
}

/* Tablero interactivo de 6 tareas */
.sec-tes-tasks-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
}

.sec-tes-tasks-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.sec-tes-task {
  background: var(--bg);
  border: 1px solid var(--hairline);
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  transition: border-color 160ms var(--ease-out), background-color 160ms var(--ease-out);
}

.sec-tes-task.is-voted {
  background: var(--bone);
  border-color: var(--ink);
}

.sec-tes-task-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.sec-tes-task-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  color: var(--muted);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

.sec-tes-task-name {
  font-size: var(--text-h);
  font-weight: 600;
  line-height: 1.3;
  color: var(--ink);
  flex: 1;
}

.sec-tes-task-seg {
  display: inline-flex;
  border: 1px solid var(--ink);
  background: var(--bg);
  align-self: flex-start;
}

.sec-tes-task-opt {
  border: none;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.03em;
  padding: 7px 14px;
  cursor: pointer;
  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out);
}

.sec-tes-task-opt + .sec-tes-task-opt {
  border-left: 1px solid var(--ink);
}

.sec-tes-task-opt:hover {
  background: var(--bone);
}

.sec-tes-task-opt.is-selected {
  background: var(--ink);
  color: var(--bone);
}

.sec-tes-task-opt.is-selected[data-choice="comprime"] {
  background: var(--vermilion);
  color: var(--ink);
}

.sec-tes-task-opt.is-selected[data-choice="gana"] {
  background: var(--green);
  color: var(--ink);
}

.sec-tes-task-feedback {
  padding-top: 12px;
  border-top: 1px solid var(--hairline);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sec-tes-task-verdict {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--ink);
}

.sec-tes-task-expl {
  font-size: var(--text-body);
  line-height: 1.52;
  color: var(--muted);
}

/* Bloques de ensayo textual extenso (tesis-80-amba y tesis-costo-estudio-2027) */
.sec-tes-essay {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
  padding-top: 32px;
  border-top: 1px solid var(--hairline);
  align-items: stretch;
}

.sec-tes-essay-side {
  grid-column: span 5;
  background: var(--bone);
  border: 1px solid var(--hairline);
  padding: 24px 26px 26px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 24px;
  min-width: 0;
}

.sec-tes-essay-main {
  grid-column: span 7;
  background: var(--bg);
  border: 1px solid var(--hairline);
  padding: 24px 28px 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  min-width: 0;
}

.sec-tes-essay-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(24px, 2.7vw, 36px);
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.sec-tes-essay-quote {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(17px, 1.55vw, 21px);
  line-height: 1.26;
  letter-spacing: -0.02em;
  color: var(--ink);
  padding-top: 18px;
  border-top: 1px solid var(--hairline);
}

.sec-tes-dot-accent {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--vermilion);
  vertical-align: middle;
  margin-right: 8px;
}

.sec-tes-essay-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sec-tes-questions {
  border-top: 1px solid var(--hairline);
  margin-top: 4px;
}

.sec-tes-q-item {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid var(--hairline);
  font-size: var(--text-body);
  line-height: 1.56;
  color: var(--ink);
}

.sec-tes-q-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  color: var(--muted);
}

.sec-tes-source-note {
  font-size: var(--text-sm);
  line-height: 1.5;
  color: var(--muted);
  padding: 12px 14px;
  background: var(--bone);
  border-left: 3px solid var(--ink);
}

.sec-tes-essay-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid var(--hairline);
}

/* Módulo interactivo Deshonorarios (Carbón #121211 plano modular) */
.sec-tes-sim {
  background: var(--ink);
  color: #FAF9F6;
  border: 1px solid var(--ink);
  padding: 28px 30px 30px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sec-tes-sim-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 28px;
  align-items: start;
}

.sec-tes-sim-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(26px, 3vw, 40px);
  line-height: 0.98;
  letter-spacing: -0.03em;
  color: #FAF9F6;
  margin-bottom: 12px;
}

.sec-tes-sim-desc {
  font-size: var(--text-body);
  line-height: 1.56;
  color: #C9C8C0;
  max-width: 58ch;
  margin-bottom: 20px;
}

.sec-tes-sim-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  border: 1px solid rgba(250, 249, 246, 0.34);
  margin-bottom: 22px;
}

.sec-tes-sim-tab {
  border: none;
  background: transparent;
  color: #FAF9F6;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  padding: 9px 16px;
  cursor: pointer;
  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out);
}

.sec-tes-sim-tab + .sec-tes-sim-tab {
  border-left: 1px solid rgba(250, 249, 246, 0.24);
}

.sec-tes-sim-tab:hover {
  background: rgba(250, 249, 246, 0.12);
}

.sec-tes-sim-tab.is-active {
  background: var(--yellow);
  color: var(--ink);
}

.sec-tes-slider-block {
  margin-bottom: 18px;
}

.sec-tes-slider-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 8px;
  font-size: var(--text-sm);
  color: #C9C8C0;
}

.sec-tes-slider-val {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-h);
  color: #FAF9F6;
  font-variant-numeric: tabular-nums;
}

.sec-tes-ruler {
  padding: 14px 12px 10px;
  border: 1px solid rgba(250, 249, 246, 0.24);
  background:
    repeating-linear-gradient(
      90deg,
      rgba(250, 249, 246, 0.22) 0,
      rgba(250, 249, 246, 0.22) 1px,
      transparent 1px,
      transparent 12px
    ) top left / 100% 8px no-repeat,
    rgba(250, 249, 246, 0.04);
}

.sec-tes-range {
  width: 100%;
  accent-color: var(--yellow);
  cursor: pointer;
  height: 22px;
  background: transparent;
}

.sec-tes-ruler-bounds {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-sm);
  color: #C9C8C0;
  margin-top: 4px;
}

/* Panel derecho del simulador: cifras tabulares + barra comparativa */
.sec-tes-sim-readout {
  border: 1px solid rgba(250, 249, 246, 0.22);
  background: #1A1A18;
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sec-tes-kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(250, 249, 246, 0.18);
}

.sec-tes-kpi {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sec-tes-kpi-label {
  font-size: var(--text-sm);
  color: #C9C8C0;
}

.sec-tes-kpi-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(22px, 2.3vw, 30px);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: #FAF9F6;
  font-variant-numeric: tabular-nums;
}

.sec-tes-kpi-num-yellow {
  color: var(--yellow);
}

.sec-tes-kpi-num-vermilion {
  color: var(--vermilion);
}

.sec-tes-kpi-sub-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.sec-tes-kpi-sub-num {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: var(--text-h);
  color: #FAF9F6;
  font-variant-numeric: tabular-nums;
}

.sec-tes-bar-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sec-tes-bar {
  width: 100%;
  height: 22px;
  border: 1px solid rgba(250, 249, 246, 0.34);
  background: var(--vermilion);
  overflow: hidden;
  display: flex;
}

.sec-tes-bar-paid {
  height: 100%;
  background: var(--yellow);
  transition: width 180ms var(--ease-out);
}

.sec-tes-bar-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: var(--text-sm);
  color: #C9C8C0;
}

.sec-tes-swatch {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 6px;
  vertical-align: middle;
}

.sec-tes-sim-aviso {
  padding-top: 16px;
  border-top: 1px solid rgba(250, 249, 246, 0.18);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  font-size: var(--text-sm);
  line-height: 1.5;
  color: #C9C8C0;
}

.sec-tes-sim-aviso p {
  max-width: 78ch;
}

.sec-tes-sim-copy {
  border: 1px solid rgba(250, 249, 246, 0.42);
  background: transparent;
  color: #FAF9F6;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 600;
  padding: 8px 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out), border-color 150ms var(--ease-out);
}

.sec-tes-sim-copy:hover {
  background: #FAF9F6;
  color: var(--ink);
  border-color: #FAF9F6;
}

/* ============================================================================
   RESPONSIVO (< 1024px y < 720px)
   ============================================================================ */
@media (max-width: 1024px) {
  .sec-voc-hero-grid,
  .sec-voc-articles,
  .sec-tes-hip-spread,
  .sec-tes-sim-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .sec-voc-span-7,
  .sec-voc-span-6,
  .sec-voc-span-5 {
    grid-column: span 12;
  }

  .sec-tes-essay-side,
  .sec-tes-essay-main {
    grid-column: span 12;
  }
}

@media (max-width: 720px) {
  .sec-voc-head,
  .sec-tes-head {
    grid-template-columns: minmax(0, 1fr);
  }

  .sec-tes-index {
    min-width: 0;
    width: 100%;
  }

  .sec-voc-circle-cta {
    width: 132px;
    height: 132px;
    padding: 14px;
  }

  .sec-voc-face-split,
  .sec-voc-face-split-rev,
  .sec-tes-tasks-grid,
  .sec-tes-kpi-grid,
  .sec-tes-kpi-sub-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .sec-voc-portrait {
    min-height: 220px;
    max-height: 280px;
  }

  .sec-voc-plane,
  .sec-voc-article,
  .sec-tes-hip-main,
  .sec-tes-hip-refute,
  .sec-tes-essay-side,
  .sec-tes-essay-main,
  .sec-tes-sim {
    padding: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sec-voc-circle-cta,
  .sec-tes-index-btn,
  .sec-tes-reset-btn,
  .sec-tes-task,
  .sec-tes-task-opt,
  .sec-tes-sim-tab,
  .sec-tes-bar-paid,
  .sec-tes-sim-copy {
    transition: none !important;
  }

  .sec-voc-circle-cta:hover {
    transform: none !important;
  }
}
`;
    document.head.appendChild(style);
  }

  /* ==========================================================================
     SECCIÓN 1 · VOCES (Tanda 1 B&N · Muro asimétrico estilo counter-forms)
     Prioriza caras, citas y vínculo intuitivo con la entrevista completa.
     ========================================================================== */
  const VOCES_BW_STYLE_ID = 'v2-style-voces-bw';
  let vocesFilter = 'todas';
  let vocesCleanup = [];

  function isReduced() {
    const a = api();
    if (a && typeof a.isReducedMotion === 'function') return a.isReducedMotion();
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function ensureVocesBwStyles() {
    if (document.getElementById(VOCES_BW_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = VOCES_BW_STYLE_ID;
    style.textContent = `
      /* === SEC VOCES v2.4 · BLANCO Y NEGRO · COUNTER-FORMS + TANDA 2 === */
      .voc-bw-root {
        display: block;
        width: 100%;
        color: #121211;
      }

      /* Cabecera editorial ligera */
      .voc-bw-head {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px 24px;
        padding-bottom: 14px;
        margin-bottom: 26px;
        border-bottom: 1px solid rgba(18, 18, 17, 0.14);
      }
      .voc-bw-title {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: clamp(32px, 4.2vw, 56px);
        line-height: 0.96;
        letter-spacing: -0.032em;
        color: #121211;
      }
      .voc-bw-lead {
        margin-top: 6px;
        font-size: 13.5px;
        line-height: 1.45;
        color: #52524D;
        max-width: 56ch;
      }
      .voc-bw-filters {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .voc-bw-fbtn {
        appearance: none;
        padding: 6px 12px;
        border: 1px solid rgba(18, 18, 17, 0.28);
        border-radius: 0;
        background: #FFFFFF;
        color: #121211;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out), border-color 140ms var(--ease-out);
      }
      .voc-bw-fbtn:hover,
      .voc-bw-fbtn.is-active {
        background: #121211;
        color: #FFFFFF;
        border-color: #121211;
      }

      /* Grilla perceptible pero levemente corrida (hemisferios desiguales + sub-grillas desfasadas) */
      .voc-bw-stage {
        display: grid;
        grid-template-columns: minmax(0, 5.15fr) minmax(0, 6.85fr);
        gap: 28px;
        align-items: start;
      }

      .voc-bw-left {
        display: grid;
        grid-template-columns: minmax(0, 2.35fr) minmax(0, 2.8fr);
        gap: 24px;
        align-items: start;
      }

      .voc-bw-col {
        display: flex;
        flex-direction: column;
        gap: 26px;
        min-width: 0;
      }

      .voc-bw-col-shift {
        margin-top: 26px;
      }

      .voc-bw-right {
        display: flex;
        flex-direction: column;
        gap: 26px;
        min-width: 0;
      }

      .voc-bw-right-split {
        display: grid;
        grid-template-columns: minmax(0, 3.65fr) minmax(0, 3.2fr);
        gap: 24px;
        align-items: start;
      }

      /* Desplazamientos sutiles controlados (bolsillos de aire estilo counter-forms) */
      .voc-shift-r { width: 95%; margin-left: auto; }
      .voc-shift-l { width: 94%; margin-right: auto; }
      .voc-shift-down { margin-top: 28px; }
      .voc-shift-up { margin-top: 10px; }

      /* Vista filtrada balanceada */
      .voc-bw-filtered {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
        align-items: start;
      }
      .voc-bw-filtered.is-two-col {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      /* Tarjeta editorial plana sin bordes pesados (counter-forms) */
      .voc-bw-card {
        appearance: none;
        position: relative;
        width: 100%;
        min-width: 0;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 14px;
        padding: 15px 17px 14px;
        border: 1px solid transparent;
        border-radius: 0;
        background: #F1F0EB;
        color: #121211;
        text-align: left;
        cursor: pointer;
        transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .voc-bw-card.is-paper {
        background: #FAF9F6;
        border-color: rgba(18, 18, 17, 0.1);
      }

      .voc-bw-card.is-contrast {
        background: #E9E8E2;
        color: #121211;
        border-color: rgba(18, 18, 17, 0.28);
      }

      .voc-bw-card.is-dark {
        background: #121211;
        color: #FFFFFF;
        border-color: #121211;
      }

      .voc-bw-card:hover,
      .voc-bw-card:focus-visible {
        background: #121211;
        color: #FFFFFF;
        border-color: #121211;
      }

      .voc-bw-card.is-dark:hover,
      .voc-bw-card.is-dark:focus-visible {
        background: #FFFFFF;
        color: #121211;
        border-color: #121211;
      }

      /* Vínculo visual Cara <-> Cita de la misma entrevista */
      .voc-bw-card.is-pair-focus {
        border-color: #121211;
        box-shadow: inset 0 0 0 2px #121211;
        transform: translate3d(0, -2px, 0);
      }
      .voc-bw-card.is-dark.is-pair-focus {
        box-shadow: inset 0 0 0 2px #FFFFFF;
      }

      .voc-bw-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.07em;
        text-transform: uppercase;
        opacity: 0.62;
      }
      .voc-bw-tag {
        font-size: 9px;
        letter-spacing: 0.06em;
        opacity: 0.72;
        white-space: nowrap;
        flex-shrink: 0;
      }

      /* Contraste tipográfico marcado: titulares gigantes vs. cuerpos editoriales compactos */
      .voc-bw-giant {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: clamp(32px, 3.65vw, 54px);
        line-height: 0.96;
        letter-spacing: -0.036em;
        padding: 4px 0 6px;
      }

      .voc-bw-giant-duo {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 6px 0 8px;
      }
      .voc-bw-giant-strong {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: clamp(34px, 3.9vw, 58px);
        line-height: 0.94;
        letter-spacing: -0.038em;
      }
      .voc-bw-giant-light {
        font-family: var(--font-sans);
        font-weight: 400;
        font-size: clamp(30px, 3.45vw, 50px);
        line-height: 0.98;
        letter-spacing: -0.032em;
        font-style: italic;
        opacity: 0.88;
      }

      .voc-bw-bigquote {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: clamp(22px, 2.05vw, 31px);
        line-height: 1.06;
        letter-spacing: -0.028em;
        padding: 2px 0;
      }

      .voc-bw-midquote {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(17px, 1.45vw, 22px);
        line-height: 1.15;
        letter-spacing: -0.022em;
      }

      .voc-bw-shortquote {
        font-size: 13.5px;
        font-weight: 600;
        line-height: 1.42;
      }

      .voc-bw-excerpt {
        font-size: 13px;
        line-height: 1.54;
        opacity: 0.82;
        max-width: 56ch;
      }

      /* Fotos compactas B&N */
      .voc-bw-photo {
        width: 100%;
        aspect-ratio: 4 / 3;
        max-height: 220px;
        overflow: hidden;
        background: #E2E1DA;
      }
      .voc-bw-photo.is-portrait {
        aspect-ratio: 4 / 5;
        max-height: 280px;
      }
      .voc-bw-photo.is-wide {
        aspect-ratio: 16 / 10;
        max-height: 200px;
      }
      .voc-bw-photo img,
      .voc-bw-mini-avatar img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        color: transparent;
        font-size: 0;
        filter: grayscale(100%) contrast(1.08);
        transition: transform 320ms var(--ease-out);
      }
      .voc-bw-card:hover .voc-bw-photo img {
        transform: scale(1.03);
      }

      /* Pie discreto y claro de atribución (quién dijo qué + CTA explícito) */
      .voc-bw-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(128, 128, 120, 0.22);
      }
      .voc-bw-who {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .voc-bw-mini-avatar {
        width: 30px;
        height: 30px;
        flex-shrink: 0;
        overflow: hidden;
        border: 1px solid currentColor;
        background: #E2E1DA;
      }
      .voc-bw-who-meta {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .voc-bw-who-name {
        font-size: 12px;
        font-weight: 600;
        line-height: 1.22;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .voc-bw-who-role {
        font-size: 10.5px;
        opacity: 0.68;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .voc-bw-cta {
        font-size: 11px;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
      }

      /* Pie limpio de convocatoria */
      .voc-bw-footer {
        margin-top: 44px;
        padding-top: 18px;
        border-top: 1px solid rgba(18, 18, 17, 0.14);
      }
      .voc-bw-sumate-bar {
        appearance: none;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding: 13px 18px;
        border: 1px solid #121211;
        background: #FFFFFF;
        color: #121211;
        font-family: var(--font-sans);
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
      }
      .voc-bw-sumate-bar:hover {
        background: #121211;
        color: #FFFFFF;
      }

      @media (max-width: 1120px) {
        .voc-bw-stage {
          grid-template-columns: 1fr;
          gap: 24px;
        }
        .voc-bw-filtered {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 767px) {
        .voc-bw-head {
          padding-bottom: 14px;
          margin-bottom: 18px;
        }
        .voc-bw-left,
        .voc-bw-right-split,
        .voc-bw-filtered,
        .voc-bw-filtered.is-two-col {
          grid-template-columns: 1fr;
          gap: 14px;
        }
        .voc-bw-col,
        .voc-bw-right {
          gap: 14px;
        }
        .voc-bw-col-shift,
        .voc-shift-down,
        .voc-shift-up {
          margin-top: 0;
        }
        .voc-shift-r,
        .voc-shift-l {
          width: 100%;
          margin-left: 0;
          margin-right: 0;
        }
        .voc-bw-sumate-bar {
          flex-direction: column;
          align-items: flex-start;
          padding: 12px 14px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function cleanMaquetaQuote(raw) {
    return String(raw || '').replace(/^\s*\[Maqueta\s+UX\]\s*/i, '').trim();
  }

  function buildVocesBodyHtml(data, filterVal) {
    const jacu = findItem(data, 'voces-001-jacubovich');
    const bimItem = findItem(data, 'voces-002-bim-remoto');
    const catedraItem = findItem(data, 'voces-003-catedra-mesa');
    const faces = Array.isArray(data && data.vocesCarrusel) ? data.vocesCarrusel : [];

    const jacuPhoto = jacu && Array.isArray(jacu.slides) ? jacu.slides.find(s => s.tipo === 'foto') : null;
    const bimPhoto = bimItem && Array.isArray(bimItem.slides) ? bimItem.slides.find(s => s.tipo === 'foto') : null;
    const catPhoto = catedraItem && Array.isArray(catedraItem.slides) ? catedraItem.slides.find(s => s.tipo === 'foto') : null;

    const cardJacuFace = jacu ? `
      <button type="button" class="voc-bw-card" data-voc-open="${esc(jacu.id)}" data-voice-pair="${esc(jacu.id)}" data-voc-above="1">
        <div class="voc-bw-top">
          <span>ARIEL JACUBOVICH · #001</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-photo is-portrait">
          ${jacuPhoto ? `<img src="${esc(jacuPhoto.src)}" alt="Ariel Jacubovich" referrerpolicy="no-referrer" onerror="this.style.opacity='0'" />` : ''}
        </div>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">Ariel Jacubovich</span>
              <span class="voc-bw-who-role">AJOA · Vínculo declarado</span>
            </div>
          </div>
          <span class="voc-bw-cta">Abrir &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardJacuGiant = jacu ? `
      <button type="button" class="voc-bw-card is-paper voc-shift-r" data-voc-open="${esc(jacu.id)}" data-voice-pair="${esc(jacu.id)}" data-voc-above="1">
        <div class="voc-bw-top">
          <span>ENTREVISTA #001 · MESA ABIERTA EN 5 ACTOS · VÍNCULO AJOA</span>
          <span class="voc-bw-tag">AGENDA SIN CITAS AÚN</span>
        </div>
        <div class="voc-bw-giant">Proceso, docencia y obra construida.</div>
        <p class="voc-bw-excerpt">Cruce entre oficio cotidiano en estudio, docencia, uso real de herramientas de lunes a la mañana y lectura constructiva de una obra seleccionada.</p>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            ${jacuPhoto ? `<span class="voc-bw-mini-avatar"><img src="${esc(jacuPhoto.src)}" alt="Ariel Jacubovich" referrerpolicy="no-referrer" onerror="this.style.opacity='0'" /></span>` : ''}
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">Ariel Jacubovich (AJOA)</span>
              <span class="voc-bw-who-role">Entrevista #001 · Agenda en preparación</span>
            </div>
          </div>
          <span class="voc-bw-cta">Ver entrevista #001 &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardDocenteDark = faces[4] ? `
      <button type="button" class="voc-bw-card is-contrast" data-voc-open="${esc(faces[4].id)}" data-voice-pair="${esc(faces[4].id)}" data-voc-above="1">
        <div class="voc-bw-top">
          <span>${esc(faces[4].nombre)} · PREGUNTA 02</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-midquote" data-edit-path="vocesCarrusel.${esc(faces[4].id)}.cita">${esc(cleanMaquetaQuote(faces[4].cita))}</div>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            <span class="voc-bw-mini-avatar"><img src="${esc(faces[4].foto)}" alt="${esc(faces[4].nombre)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" /></span>
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">${esc(faces[4].nombre)}</span>
              <span class="voc-bw-who-role">${esc(faces[4].rol)}</span>
            </div>
          </div>
          <span class="voc-bw-cta">Leer &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardEstudioA = faces[0] ? `
      <button type="button" class="voc-bw-card is-paper" data-voc-open="${esc(faces[0].id)}" data-voice-pair="${esc(faces[0].id)}">
        <div class="voc-bw-top">
          <span>${esc(faces[0].nombre)} · CABA</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-bigquote" data-edit-path="vocesCarrusel.${esc(faces[0].id)}.cita">${esc(cleanMaquetaQuote(faces[0].cita))}</div>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            <span class="voc-bw-mini-avatar"><img src="${esc(faces[0].foto)}" alt="${esc(faces[0].nombre)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" /></span>
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">${esc(faces[0].nombre)}</span>
              <span class="voc-bw-who-role">${esc(faces[0].rol)}</span>
            </div>
          </div>
          <span class="voc-bw-cta">Entrevista &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardEstudioB = faces[1] ? `
      <button type="button" class="voc-bw-card" data-voc-open="${esc(faces[1].id)}" data-voice-pair="${esc(faces[1].id)}" data-voc-above="1">
        <div class="voc-bw-top">
          <span>${esc(faces[1].nombre)} · DIRECCIÓN DE OBRA</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-photo is-wide">
          <img src="${esc(faces[1].foto)}" alt="${esc(faces[1].nombre)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" />
        </div>
        <div class="voc-bw-shortquote">${esc(cleanMaquetaQuote(faces[1].cita))}</div>
        <div class="voc-bw-foot">
          <span class="voc-bw-who-name">${esc(faces[1].nombre)} · GBA</span>
          <span class="voc-bw-cta">Entrevista &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardEstudiante = faces[5] ? `
      <button type="button" class="voc-bw-card is-paper voc-shift-down" data-voc-open="${esc(faces[5].id)}" data-voice-pair="${esc(faces[5].id)}" data-voc-above="1">
        <div class="voc-bw-top">
          <span>${esc(faces[5].nombre)}</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-bigquote" data-edit-path="vocesCarrusel.${esc(faces[5].id)}.cita">${esc(cleanMaquetaQuote(faces[5].cita))}</div>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            <span class="voc-bw-mini-avatar"><img src="${esc(faces[5].foto)}" alt="${esc(faces[5].nombre)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" /></span>
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">${esc(faces[5].nombre)}</span>
              <span class="voc-bw-who-role">${esc(faces[5].rol)}</span>
            </div>
          </div>
          <span class="voc-bw-cta">Leer &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardEstudioD = faces[3] ? `
      <button type="button" class="voc-bw-card voc-shift-l" data-voc-open="${esc(faces[3].id)}" data-voice-pair="${esc(faces[3].id)}">
        <div class="voc-bw-top">
          <span>${esc(faces[3].nombre)} · RECICLAJE</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-photo">
          <img src="${esc(faces[3].foto)}" alt="${esc(faces[3].nombre)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" />
        </div>
        <div class="voc-bw-shortquote">${esc(cleanMaquetaQuote(faces[3].cita))}</div>
        <div class="voc-bw-foot">
          <span class="voc-bw-who-name">${esc(faces[3].nombre)}</span>
          <span class="voc-bw-cta">Entrevista &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardEstudioC = faces[2] ? `
      <button type="button" class="voc-bw-card voc-shift-r" data-voc-open="${esc(faces[2].id)}" data-voice-pair="${esc(faces[2].id)}">
        <div class="voc-bw-top">
          <span>${esc(faces[2].nombre)} · HONORARIOS</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-photo is-wide">
          <img src="${esc(faces[2].foto)}" alt="${esc(faces[2].nombre)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" />
        </div>
        <div class="voc-bw-shortquote">${esc(cleanMaquetaQuote(faces[2].cita))}</div>
        <div class="voc-bw-foot">
          <span class="voc-bw-who-name">${esc(faces[2].nombre)}</span>
          <span class="voc-bw-cta">Leer &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardBimGiant = bimItem ? `
      <button type="button" class="voc-bw-card voc-shift-l" data-voc-open="${esc(bimItem.id)}" data-voice-pair="${esc(bimItem.id)}">
        <div class="voc-bw-top">
          <span>TEXTO FIRMADO · REMOTO BIM · ${esc(bimItem.eje || 'IA y tecnología')}</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-giant-duo">
          <span class="voc-bw-giant-strong">Exportar planos</span>
          <span class="voc-bw-giant-light">sin pisar obra.</span>
        </div>
        <p class="voc-bw-excerpt">${esc(bimItem.bajada || '')}</p>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            ${bimPhoto ? `<span class="voc-bw-mini-avatar"><img src="${esc(bimPhoto.src)}" alt="${esc(bimItem.titulo)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" /></span>` : ''}
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">Equipo BIM exportador</span>
              <span class="voc-bw-who-role">Artículo firmado · Números de proceso</span>
            </div>
          </div>
          <span class="voc-bw-cta">Leer texto completo &rarr;</span>
        </div>
      </button>
    ` : '';

    const cardCatedra = catedraItem ? `
      <button type="button" class="voc-bw-card is-paper" data-voc-open="${esc(catedraItem.id)}" data-voice-pair="${esc(catedraItem.id)}">
        <div class="voc-bw-top">
          <span>CONTRAPUNTO · PREGUNTA 02</span>
          <span class="voc-bw-tag">MAQUETA</span>
        </div>
        <div class="voc-bw-midquote">${esc(catedraItem.titulo)}</div>
        <p class="voc-bw-excerpt">${esc(catedraItem.bajada || '')}</p>
        <div class="voc-bw-foot">
          <div class="voc-bw-who">
            ${catPhoto ? `<span class="voc-bw-mini-avatar"><img src="${esc(catPhoto.src)}" alt="${esc(catedraItem.titulo)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.opacity='0'" /></span>` : ''}
            <div class="voc-bw-who-meta">
              <span class="voc-bw-who-name">Docente y estudiante</span>
              <span class="voc-bw-who-role">Taller vs. mesa 2027</span>
            </div>
          </div>
          <span class="voc-bw-cta">Leer &rarr;</span>
        </div>
      </button>
    ` : '';

    if (filterVal === 'todas') {
      /* Retrato de #001 adyacente al titular gigante de #001 (col derecha del hemisferio izquierdo) */
      return `
        <section class="voc-bw-stage" aria-label="Muro de caras, citas y entrevistas">
          <div class="voc-bw-left">
            <div class="voc-bw-col">
              ${cardDocenteDark}
              ${cardEstudioD}
              ${cardCatedra}
            </div>
            <div class="voc-bw-col voc-bw-col-shift">
              ${cardJacuFace}
              ${cardEstudioA}
              ${cardEstudioC}
            </div>
          </div>

          <div class="voc-bw-right">
            ${cardJacuGiant}
            <div class="voc-bw-right-split">
              ${cardEstudioB}
              ${cardEstudiante}
            </div>
            ${cardBimGiant}
          </div>
        </section>
      `;
    }
    if (filterVal === 'entrevistas') {
      return `
        <section class="voc-bw-filtered" aria-label="Entrevistas y caras">
          ${[cardJacuFace, cardJacuGiant, cardDocenteDark, cardEstudioA, cardEstudioB, cardEstudioC, cardEstudioD, cardEstudiante].join('')}
        </section>
      `;
    }
    return `
      <section class="voc-bw-filtered is-two-col" aria-label="Textos firmados">
        ${[cardBimGiant, cardCatedra].join('')}
      </section>
    `;
  }

  function renderVoces(container, data) {
    ensureVocesBwStyles();
    container.innerHTML = `
      <div class="voc-bw-root">
        <header class="voc-bw-head">
          <div>
            <h1 class="voc-bw-title" data-edit-path="meta.ui.vocesTitle">${esc((data && data.meta && data.meta.ui && data.meta.ui.vocesTitle) || 'VOCES')}</h1>
            <p class="voc-bw-lead" data-edit-path="meta.ui.vocesLead">${esc((data && data.meta && data.meta.ui && data.meta.ui.vocesLead) || 'Caras, citas y conversaciones con estudios, cátedras y estudiantes de Buenos Aires. Tocá cualquier bloque para abrir la entrevista completa.')}</p>
          </div>
          <div class="voc-bw-filters" role="group" aria-label="Filtrar voces">
            <button type="button" class="voc-bw-fbtn ${vocesFilter === 'todas' ? 'is-active' : ''}" data-voc-filter="todas" aria-pressed="${vocesFilter === 'todas'}">Todas</button>
            <button type="button" class="voc-bw-fbtn ${vocesFilter === 'entrevistas' ? 'is-active' : ''}" data-voc-filter="entrevistas" aria-pressed="${vocesFilter === 'entrevistas'}">Entrevistas y caras</button>
            <button type="button" class="voc-bw-fbtn ${vocesFilter === 'textos' ? 'is-active' : ''}" data-voc-filter="textos" aria-pressed="${vocesFilter === 'textos'}">Textos firmados</button>
          </div>
        </header>

        <div id="vocBwBody">${buildVocesBodyHtml(data, vocesFilter)}</div>

        <footer class="voc-bw-footer">
          <button type="button" class="voc-bw-sumate-bar js-voc-sumate">
            <span>¿Querés proponer una entrevista o texto firmado con datos de proceso?</span>
            <span>Sumá tu voz en Equipo &rarr;</span>
          </button>
        </footer>
      </div>
    `;
  }

  function clearVocesCleanup() {
    vocesCleanup.forEach(fn => { try { fn(); } catch (e) {} });
    vocesCleanup = [];
  }

  function mountVoces(container, data) {
    clearVocesCleanup();

    const bodyEl = container.querySelector('#vocBwBody');
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    let bodyTriggers = [];

    function killBodyMotion() {
      bodyTriggers.forEach(t => { try { t.kill(); } catch (e) {} });
      bodyTriggers = [];
      if (gsap && bodyEl) {
        gsap.killTweensOf(bodyEl);
        gsap.killTweensOf(bodyEl.querySelectorAll('.voc-bw-card'));
      }
    }

    function bindBodyCards(animateMode) {
      if (!bodyEl) return;
      killBodyMotion();
      const allCards = Array.from(bodyEl.querySelectorAll('[data-voc-open]'));
      allCards.forEach(card => {
        const pairId = card.getAttribute('data-voice-pair');
        const focusPair = (on) => {
          if (!pairId) return;
          allCards.forEach(other => {
            if (other !== card && other.getAttribute('data-voice-pair') === pairId) {
              other.classList.toggle('is-pair-focus', on);
            }
          });
        };
        card.addEventListener('mouseenter', () => focusPair(true));
        card.addEventListener('mouseleave', () => focusPair(false));
        card.addEventListener('focusin', () => focusPair(true));
        card.addEventListener('focusout', () => focusPair(false));
        card.addEventListener('click', () => {
          if (isRev()) return;
          const id = card.getAttribute('data-voc-open');
          const a = api();
          if (!a || !id) return;
          a.openModal(id, 0);
        });
      });

      if (!gsap || isReduced()) return;

      if (animateMode === 'filter') {
        gsap.fromTo(allCards,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, stagger: 0.035, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      } else {
        const above = allCards.filter(c => c.getAttribute('data-voc-above') === '1');
        const below = allCards.filter(c => c.getAttribute('data-voc-above') !== '1');
        if (above.length) {
          gsap.fromTo(above,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.38, stagger: 0.04, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
        if (below.length && ST) {
          below.forEach(c => {
            const st = ST.create({
              trigger: c,
              start: 'top 86%',
              once: true,
              onEnter: () => {
                gsap.fromTo(c, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
              }
            });
            bodyTriggers.push(st);
          });
        }
      }
    }

    /* Filtros no destructivos: actualizan solo #vocBwBody conservando foco en .voc-bw-head */
    const filterBtns = Array.from(container.querySelectorAll('[data-voc-filter]'));
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (isRev()) return;
        const next = btn.getAttribute('data-voc-filter') || 'todas';
        if (next === vocesFilter || !bodyEl) return;
        if (window.POSMO_AUDIO) window.POSMO_AUDIO.click();
        vocesFilter = next;
        filterBtns.forEach(b => {
          const act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
        const swap = () => {
          bodyEl.innerHTML = buildVocesBodyHtml(data, vocesFilter);
          bindBodyCards('filter');
          const a = api();
          if (a && typeof a.refreshMotion === 'function') a.refreshMotion();
        };
        if (gsap && !isReduced()) {
          gsap.to(bodyEl, {
            opacity: 0,
            duration: 0.13,
            ease: 'power2.in',
            onComplete: () => {
              swap();
              gsap.set(bodyEl, { opacity: 1 });
            }
          });
        } else {
          swap();
        }
      });
    });

    const sumateBtn = container.querySelector('.js-voc-sumate');
    if (sumateBtn) {
      sumateBtn.addEventListener('click', () => {
        if (isRev()) return;
        if (window.POSMO_AUDIO) window.POSMO_AUDIO.click();
        const a = api();
        if (a && typeof a.go === 'function') {
          a.go('nosotros', { focusAnchor: 'sumate' });
        }
      });
    }

    vocesCleanup.push(killBodyMotion);
    bindBodyCards('initial');
  }

  function unmountVoces() {
    clearVocesCleanup();
  }

  function unmountTesis() {
    if (window.ScrollTrigger) {
      try { window.ScrollTrigger.getAll().forEach(t => t.kill()); } catch (e) {}
    }
  }

  /* ==========================================================================
     SECCIÓN 2 · TESIS (Prioriza despliegue textual amplio + interactivos)
     ========================================================================== */
  function renderTesis(container, data) {
    ensureStyles();

    const hipItem = findItem(data, 'tesis-hipotesis-5a');
    const ambaItem = findItem(data, 'tesis-80-amba');
    const costoItem = findItem(data, 'tesis-costo-estudio-2027');
    const simItem = findItem(data, 'tesis-deshonorarios-sim');

    const tareas = hipItem && Array.isArray(hipItem.tareas) ? hipItem.tareas : [];
    const encargos = simItem && Array.isArray(simItem.encargos) && simItem.encargos.length
      ? simItem.encargos
      : [{ id: 'reforma-ph', nombre: 'Reforma PH', arancelRefPorM2Usd: 95, horasBasePorM2: 2.6, cobroTipicoPct: 58 }];

    function renderEssayBlock(item, reverseCols, anchorId) {
      if (!item) return '';
      const preguntas = Array.isArray(item.preguntasClave) ? item.preguntasClave : [];
      const sideCol = `
        <div class="sec-tes-essay-side">
          <div>
            <div class="sec-tes-kicker">
              <span>POSMODERNECES · TESIS · ${esc(item.eje || '')}</span>
              ${item.estado === 'maqueta' ? '<span class="v2-maqueta-mark">MAQUETA</span>' : ''}
            </div>
            <h2 class="sec-tes-essay-title">${esc(item.titulo)}</h2>
          </div>
          ${item.puntoClave ? `
            <blockquote class="sec-tes-essay-quote">
              <span class="sec-tes-dot-accent" aria-hidden="true"></span>${esc(item.puntoClave)}
            </blockquote>
          ` : ''}
        </div>
      `;

      const mainCol = `
        <div class="sec-tes-essay-main">
          <div class="sec-tes-essay-body">
            <div class="sec-tes-kicker">
              <span>POSMODERNECES · TESIS · Nº ${esc(item.num || '')}</span>
              <span>${esc(item.subtitulo || '')}</span>
            </div>

            <p class="sec-tes-prose">${esc(item.resumen || '')}</p>

            ${item.puntoClave ? `
              <p class="sec-tes-prose sec-tes-prose-muted">${esc(item.puntoClave)}</p>
            ` : ''}

            ${preguntas.length ? `
              <div class="sec-tes-questions" aria-label="Preguntas centrales de la investigación">
                ${preguntas.map((q, idx) => `
                  <div class="sec-tes-q-item">
                    <span class="sec-tes-q-num">0${idx + 1}</span>
                    <span>${esc(q)}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${item.fuenteEstado ? `
              <p class="sec-tes-source-note">${esc(item.fuenteEstado)}</p>
            ` : ''}
          </div>

          <div class="sec-tes-essay-foot">
            <span class="sec-voc-note">${esc(item.datoIndice || '')}</span>
            <button type="button" class="v2-btn v2-btn-primary js-tes-open" data-open-id="${esc(item.id)}">Leer ficha completa</button>
          </div>
        </div>
      `;

      return `
        <article class="sec-tes-essay" id="${esc(anchorId)}" data-item-id="${esc(item.id)}">
          ${reverseCols ? mainCol + sideCol : sideCol + mainCol}
        </article>
      `;
    }

    container.innerHTML = `
      <div class="sec-tes-wrap">
        <header class="sec-tes-head">
          <div class="sec-tes-head-copy">
            <h1 class="v2-display-title">Tesis</h1>
            <p class="v2-section-lead">Ensayos en texto abierto, hipótesis refutables y simuladores para contrastar datos reales del oficio en Buenos Aires.</p>
          </div>

          <nav class="sec-tes-index" aria-label="Índice de piezas en Tesis">
            <span class="sec-tes-index-label">Índice de lectura</span>
            ${hipItem ? `<button type="button" class="sec-tes-index-btn js-tes-jump" data-jump="tes-hipotesis"><span>Hipótesis a 5 años</span><span class="sec-tes-index-meta">v1.0 Real</span></button>` : ''}
            ${ambaItem ? `<button type="button" class="sec-tes-index-btn js-tes-jump" data-jump="tes-amba"><span>80% ciudad AMBA</span><span class="sec-tes-index-meta">Maqueta</span></button>` : ''}
            ${costoItem ? `<button type="button" class="sec-tes-index-btn js-tes-jump" data-jump="tes-costo"><span>Costo estudio 2027</span><span class="sec-tes-index-meta">Maqueta</span></button>` : ''}
            ${simItem ? `<button type="button" class="sec-tes-index-btn js-tes-jump" data-jump="tes-deshonorarios"><span>Simulador Deshonorarios</span><span class="sec-tes-index-meta">Interactivo</span></button>` : ''}
          </nav>
        </header>

        ${hipItem ? `
          <section class="sec-tes-hip-section" id="tes-hipotesis" aria-label="Hipótesis a 5 años">
            <div class="sec-tes-hip-spread">
              <article class="sec-tes-hip-main">
                <div class="sec-tes-kicker">
                  <span>POSMODERNECES · TESIS · ${esc(hipItem.eje || 'IA y tecnología')}</span>
                  <span>PIEZA REAL · v1.0 · Nº ${esc(hipItem.num || '16')}</span>
                </div>
                <h2 class="sec-tes-hip-title">${esc(hipItem.titulo)}</h2>
                <p class="sec-tes-prose">${esc(hipItem.descripcion || '')}</p>
                <div class="sec-tes-statement">${esc(hipItem.hipotesisResumen || '')}</div>
              </article>

              <aside class="sec-tes-hip-refute" aria-label="Criterio de refutación y balance de lectura">
                <div>
                  <div class="sec-tes-kicker sec-tes-kicker-yellow">
                    <span>QUÉ REFUTARÍA ESTA TESIS</span>
                    <span>v1.0</span>
                  </div>
                  <p class="sec-tes-refute-text">${esc(hipItem.queRefutaria || '')}</p>
                </div>

                <div class="sec-tes-tally-box">
                  <div class="sec-tes-tally-row">
                    <span>Tareas clasificadas</span>
                    <span class="sec-tes-tally-num js-hip-count">0 / ${tareas.length}</span>
                  </div>
                  <div class="sec-tes-tally-row">
                    <span>Coincidencia con POSMODERNECES</span>
                    <span class="sec-tes-tally-num js-hip-match">0 / 0</span>
                  </div>
                  <button type="button" class="sec-tes-reset-btn js-hip-reset" style="display:none;">Reiniciar tablero</button>
                </div>
              </aside>
            </div>

            <div class="sec-tes-tasks-head">
              <span class="v2-h">Tablero de 6 tareas del estudio porteño</span>
              <span class="v2-sm" style="color:var(--muted);">Marcá tu lectura por tarea. Tu elección queda guardada en este navegador.</span>
            </div>

            <div class="sec-tes-tasks-grid" id="tesHipGrid">
              ${tareas.map((t, i) => `
                <article class="sec-tes-task" data-task-id="${esc(t.id)}" data-postura="${esc(t.posturaPosmo)}">
                  <div class="sec-tes-task-top">
                    <span class="sec-tes-task-num">0${i + 1}</span>
                    <h3 class="sec-tes-task-name">${esc(t.nombre)}</h3>
                  </div>

                  <div class="sec-tes-task-seg" role="group" aria-label="Clasificar ${esc(t.nombre)}">
                    <button type="button" class="sec-tes-task-opt js-hip-opt" data-task-id="${esc(t.id)}" data-choice="comprime" aria-pressed="false">SE COMPRIME</button>
                    <button type="button" class="sec-tes-task-opt js-hip-opt" data-task-id="${esc(t.id)}" data-choice="gana" aria-pressed="false">GANA PESO</button>
                  </div>

                  <div class="sec-tes-task-feedback js-hip-fb" style="display:none;">
                    <div class="sec-tes-task-verdict js-hip-verdict"></div>
                    <p class="sec-tes-task-expl">${esc(t.explicacion || '')}</p>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${renderEssayBlock(ambaItem, false, 'tes-amba')}
        ${renderEssayBlock(costoItem, true, 'tes-costo')}

        ${simItem ? `
          <section class="sec-tes-sim" id="tes-deshonorarios" aria-label="Simulador Deshonorarios">
            <div class="sec-tes-kicker sec-tes-kicker-dark">
              <span>POSMODERNECES · TESIS · ${esc(simItem.eje || 'Economía y oficio')} · SIMULADOR</span>
              <span class="v2-maqueta-mark">MAQUETA</span>
            </div>

            <div class="sec-tes-sim-grid">
              <div>
                <h2 class="sec-tes-sim-title">${esc(simItem.titulo)}</h2>
                <p class="sec-tes-sim-desc">${esc(simItem.descripcion || '')}</p>

                <div class="sec-tes-sim-tabs" role="tablist" aria-label="Tipo de encargo">
                  ${encargos.map((en, idx) => `
                    <button type="button" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" class="sec-tes-sim-tab js-sim-tab ${idx === 0 ? 'is-active' : ''}" data-eidx="${idx}">${esc(en.nombre)}</button>
                  `).join('')}
                </div>

                <div class="sec-tes-slider-block">
                  <div class="sec-tes-slider-head">
                    <label for="tesSimM2">Superficie del encargo</label>
                    <span class="sec-tes-slider-val js-sim-m2-val">120 m²</span>
                  </div>
                  <div class="sec-tes-ruler">
                    <input type="range" id="tesSimM2" class="sec-tes-range js-sim-m2" min="40" max="450" step="10" value="120" aria-label="Superficie en metros cuadrados" />
                    <div class="sec-tes-ruler-bounds">
                      <span>40 m²</span>
                      <span>240 m²</span>
                      <span>450 m²</span>
                    </div>
                  </div>
                </div>

                <div class="sec-tes-slider-block">
                  <div class="sec-tes-slider-head">
                    <label for="tesSimPct">Porcentaje realmente cobrado en calle</label>
                    <span class="sec-tes-slider-val js-sim-pct-val">${esc(encargos[0].cobroTipicoPct || 58)}%</span>
                  </div>
                  <div class="sec-tes-ruler">
                    <input type="range" id="tesSimPct" class="sec-tes-range js-sim-pct" min="20" max="100" step="1" value="${esc(encargos[0].cobroTipicoPct || 58)}" aria-label="Porcentaje del honorario cobrado" />
                    <div class="sec-tes-ruler-bounds">
                      <span>20%</span>
                      <span>60%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="sec-tes-sim-readout">
                <div class="sec-tes-kpi-grid">
                  <div class="sec-tes-kpi">
                    <span class="sec-tes-kpi-label">Honorario sugerido (ref.)</span>
                    <span class="sec-tes-kpi-num js-sim-sug">USD 0</span>
                  </div>
                  <div class="sec-tes-kpi">
                    <span class="sec-tes-kpi-label">Honorario cobrado</span>
                    <span class="sec-tes-kpi-num sec-tes-kpi-num-yellow js-sim-cob">USD 0</span>
                  </div>
                </div>

                <div class="sec-tes-kpi-sub-row">
                  <div class="sec-tes-kpi">
                    <span class="sec-tes-kpi-label">Brecha no cobrada</span>
                    <span class="sec-tes-kpi-num sec-tes-kpi-num-vermilion js-sim-gap">USD 0</span>
                  </div>
                  <div class="sec-tes-kpi">
                    <span class="sec-tes-kpi-label">Horas sin remunerar</span>
                    <span class="sec-tes-kpi-sub-num js-sim-hrs">0 h</span>
                  </div>
                </div>

                <div class="sec-tes-kpi-sub-row">
                  <div class="sec-tes-kpi">
                    <span class="sec-tes-kpi-label">Valor hora efectivo</span>
                    <span class="sec-tes-kpi-sub-num js-sim-vh">USD 0,0 / h</span>
                  </div>
                  <div class="sec-tes-kpi">
                    <span class="sec-tes-kpi-label">Referencia del encargo</span>
                    <span class="sec-tes-kpi-sub-num js-sim-ref">USD 95 / m²</span>
                  </div>
                </div>

                <div class="sec-tes-bar-wrap">
                  <div class="sec-tes-bar" aria-label="Comparativa visual entre honorario cobrado y brecha no cobrada">
                    <div class="sec-tes-bar-paid js-sim-bar-paid" style="width:58%;"></div>
                  </div>
                  <div class="sec-tes-bar-legend">
                    <span><span class="sec-tes-swatch" style="background:var(--yellow);"></span><span class="js-sim-leg-paid">Cobrado: 58%</span></span>
                    <span><span class="sec-tes-swatch" style="background:var(--vermilion);"></span><span class="js-sim-leg-gap">Brecha: 42%</span></span>
                  </div>
                </div>
              </div>
            </div>

            <div class="sec-tes-sim-aviso">
              <p>${esc(simItem.avisoIlustrativo || 'Valores ilustrativos de maqueta.')}</p>
              <button type="button" class="sec-tes-sim-copy js-sim-copy" data-copy-id="${esc(simItem.id)}">Copiar enlace del simulador</button>
            </div>
          </section>
        ` : ''}
      </div>
    `;
  }

  function mountTesis(container, data) {
    // 1. Navegación interna del índice de Tesis
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.querySelectorAll('.js-tes-jump').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isRev()) return;
        const targetId = btn.getAttribute('data-jump');
        const el = targetId && container.querySelector('#' + targetId);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });

    // 2. Apertura de modal para fichas de ensayo
    container.querySelectorAll('.js-tes-open').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isRev()) return;
        const id = btn.getAttribute('data-open-id');
        const a = api();
        if (!a || !id) return;
        const item = findItem(data, id);
        a.openModal(item || id, 0);
      });
    });

    // 3. Interacción persistente de Hipótesis a 5 años (posmo_v2_hipotesis_v1)
    const hipItem = findItem(data, 'tesis-hipotesis-5a');
    if (hipItem && Array.isArray(hipItem.tareas)) {
      let votes = loadHipotesisVotes();
      const countEl = container.querySelector('.js-hip-count');
      const matchEl = container.querySelector('.js-hip-match');
      const resetBtn = container.querySelector('.js-hip-reset');
      const taskCards = Array.from(container.querySelectorAll('.sec-tes-task'));

      function syncHipotesisUI() {
        let answered = 0;
        let matched = 0;

        taskCards.forEach(card => {
          const tid = card.getAttribute('data-task-id');
          const postura = card.getAttribute('data-postura');
          const choice = votes[tid] || null;
          const fb = card.querySelector('.js-hip-fb');
          const verdict = card.querySelector('.js-hip-verdict');

          card.classList.toggle('is-voted', Boolean(choice));
          card.querySelectorAll('.js-hip-opt').forEach(opt => {
            const c = opt.getAttribute('data-choice');
            const selected = choice === c;
            opt.classList.toggle('is-selected', selected);
            opt.setAttribute('aria-pressed', String(selected));
          });

          if (choice) {
            answered += 1;
            const same = choice === postura;
            if (same) matched += 1;
            const labelPosmo = postura === 'comprime' ? 'SE COMPRIME' : 'GANA PESO';
            if (verdict) {
              verdict.textContent = same
                ? `Coincide con POSMODERNECES (${labelPosmo})`
                : `Difiere de POSMODERNECES (nuestra hipótesis marca ${labelPosmo})`;
            }
            if (fb) fb.style.display = 'flex';
          } else if (fb) {
            fb.style.display = 'none';
          }
        });

        if (countEl) countEl.textContent = `${answered} / ${hipItem.tareas.length}`;
        if (matchEl) matchEl.textContent = `${matched} / ${answered}`;
        if (resetBtn) resetBtn.style.display = answered > 0 ? 'inline-block' : 'none';
      }

      container.querySelectorAll('.js-hip-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          if (isRev()) return;
          const tid = btn.getAttribute('data-task-id');
          const choice = btn.getAttribute('data-choice');
          if (!tid || !choice) return;
          votes[tid] = choice;
          saveHipotesisVotes(votes);
          syncHipotesisUI();
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (isRev()) return;
          votes = {};
          saveHipotesisVotes(votes);
          syncHipotesisUI();
        });
      }

      syncHipotesisUI();
    }

    // 4. Simulador interactivo Deshonorarios
    const simItem = findItem(data, 'tesis-deshonorarios-sim');
    if (simItem) {
      const encargos = Array.isArray(simItem.encargos) && simItem.encargos.length
        ? simItem.encargos
        : [{ id: 'reforma-ph', nombre: 'Reforma PH', arancelRefPorM2Usd: 95, horasBasePorM2: 2.6, cobroTipicoPct: 58 }];

      let encIdx = 0;
      let m2Val = 120;
      let pctVal = Number(encargos[0].cobroTipicoPct) || 58;

      const tabBtns = Array.from(container.querySelectorAll('.js-sim-tab'));
      const m2Input = container.querySelector('.js-sim-m2');
      const pctInput = container.querySelector('.js-sim-pct');
      const m2Out = container.querySelector('.js-sim-m2-val');
      const pctOut = container.querySelector('.js-sim-pct-val');
      const sugEl = container.querySelector('.js-sim-sug');
      const cobEl = container.querySelector('.js-sim-cob');
      const gapEl = container.querySelector('.js-sim-gap');
      const hrsEl = container.querySelector('.js-sim-hrs');
      const vhEl = container.querySelector('.js-sim-vh');
      const refEl = container.querySelector('.js-sim-ref');
      const barPaid = container.querySelector('.js-sim-bar-paid');
      const legPaid = container.querySelector('.js-sim-leg-paid');
      const legGap = container.querySelector('.js-sim-leg-gap');
      const copyBtn = container.querySelector('.js-sim-copy');

      function updateSim() {
        const enc = encargos[encIdx] || encargos[0];
        const arancel = Number(enc.arancelRefPorM2Usd) || 95;
        const hrsM2 = Number(enc.horasBasePorM2) || 2.5;
        const sug = m2Val * arancel;
        const cob = sug * (pctVal / 100);
        const gap = Math.max(0, sug - cob);
        const totalHrs = m2Val * hrsM2;
        const unpaidHrs = Math.max(0, totalHrs * (1 - pctVal / 100));
        const vh = totalHrs > 0 ? cob / totalHrs : 0;
        const gapPct = Math.max(0, 100 - pctVal);

        if (m2Out) m2Out.textContent = `${m2Val} m²`;
        if (pctOut) pctOut.textContent = `${pctVal}%`;
        if (sugEl) sugEl.textContent = formatUsd(sug);
        if (cobEl) cobEl.textContent = formatUsd(cob);
        if (gapEl) gapEl.textContent = formatUsd(gap);
        if (hrsEl) hrsEl.textContent = `${Math.round(unpaidHrs)} h`;
        if (vhEl) vhEl.textContent = `USD ${formatDecimal(vh)} / h`;
        if (refEl) refEl.textContent = `USD ${arancel} / m²`;
        if (barPaid) barPaid.style.width = `${pctVal}%`;
        if (legPaid) legPaid.textContent = `Cobrado: ${pctVal}%`;
        if (legGap) legGap.textContent = `Brecha: ${gapPct}%`;
      }

      tabBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          if (isRev()) return;
          encIdx = idx;
          tabBtns.forEach((b, k) => {
            b.classList.toggle('is-active', k === encIdx);
            b.setAttribute('aria-selected', String(k === encIdx));
          });
          pctVal = Number(encargos[encIdx].cobroTipicoPct) || 58;
          if (pctInput) pctInput.value = String(pctVal);
          updateSim();
        });
      });

      if (m2Input) {
        m2Input.addEventListener('input', () => {
          if (isRev()) {
            m2Input.value = String(m2Val);
            return;
          }
          m2Val = Number(m2Input.value);
          updateSim();
        });
      }

      if (pctInput) {
        pctInput.addEventListener('input', () => {
          if (isRev()) {
            pctInput.value = String(pctVal);
            return;
          }
          pctVal = Number(pctInput.value);
          updateSim();
        });
      }

      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          if (isRev()) return;
          const a = api();
          const cid = copyBtn.getAttribute('data-copy-id');
          if (a && typeof a.copyLink === 'function' && cid) {
            a.copyLink(cid, copyBtn);
          }
        });
      }

      updateSim();
    }
  }

  /* ==========================================================================
     REGISTRO EN window.POSMO_V2
     ========================================================================== */
  if (window.POSMO_V2 && typeof window.POSMO_V2.registerSection === 'function') {
    window.POSMO_V2.registerSection('voces', {
      render: renderVoces,
      mount: mountVoces,
      unmount: unmountVoces
    });
    window.POSMO_V2.registerSection('tesis', {
      render: renderTesis,
      mount: mountTesis,
      unmount: unmountTesis
    });
  }
})();
