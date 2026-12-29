/* ============================================================================
   POSMODERNECES — Capa de datos editoriales del canal Web (posmoderneces.ar)
   Fuente sincronizada con:
   - 01_POSMODERNECES/MANIFIESTO_Y_FUNDAMENTOS.md (v1.0 · 26/12/2026)
   - 05_WEB/MANUAL_WEB.md (Texto Madre v1.0 · 159 palabras)
   Carga directa via <script src="./datos_web.js" charset="UTF-8"></script>
   Compatible con apertura local por doble clic (file:///) en Windows.
   ============================================================================ */

window.POSMODERNECES_WEB = {
  meta: {
    version: 'v1.0',
    ultimaActualizacion: '2026-12-26',
    dominioObjetivo: 'posmoderneces.ar',
    slidesUrl: 'https://docs.google.com/presentation/d/1cw3Gf-nUZ-2c6veHAtVZ-6J9gsbzqTGgE5_0Y3e3CRY/edit',
    contacto: {
      email: 'hola@posmoderneces.ar',
      instagram: '@posmoderneces'
    }
  },

  resumenPendientes() {
    const itemsArr = Array.isArray(this.items) ? this.items : [];
    const itemIdSet = new Set(itemsArr.map(i => i.id));
    const vocesArr = Array.isArray(this.vocesCarrusel) ? this.vocesCarrusel : [];
    const muroTits = [];
    if (Array.isArray(this.ahoraMuro)) {
      this.ahoraMuro.forEach(m => {
        if (m && Array.isArray(m.titulares)) {
          m.titulares.forEach(t => {
            if (!t.itemId || !itemIdSet.has(t.itemId)) muroTits.push(t);
          });
        }
      });
    }
    const pendItems = itemsArr.filter(i => i.estado === 'maqueta');
    const pendVoces = vocesArr.filter(v => (v.estado || 'maqueta') === 'maqueta');
    const pendMuro = muroTits.filter(t => (t.estado || 'maqueta') === 'maqueta');
    const total = itemsArr.length + vocesArr.length + muroTits.length;
    const pendientes = pendItems.length + pendVoces.length + pendMuro.length;
    return {
      total,
      pendientes,
      reales: total - pendientes,
      ids: pendItems.map(i => i.id).concat(pendVoces.map(v => v.id), pendMuro.map(t => t.id)),
      desglose: {
        items: { total: itemsArr.length, pendientes: pendItems.length },
        vocesCarrusel: { total: vocesArr.length, pendientes: pendVoces.length },
        ahoraMuro: { total: muroTits.length, pendientes: pendMuro.length }
      }
    };
  },

  vocesCarrusel: [
    {
      id: 'voz-maqueta-01',
      nombre: 'Estudio A',
      rol: 'Estudio chico · CABA',
      foto: 'https://images.unsplash.com/photo-1623366302587-b38b1ddaefd9?auto=format&fit=crop&w=320&q=80',
      cita: '[Maqueta UX] "Una obra aporta al debate cuando muestra decisiones constructivas, presupuesto verificado y qué se tuvo que resignar en el proceso."',
      estado: 'maqueta'
    },
    {
      id: 'voz-maqueta-02',
      nombre: 'Estudio B',
      rol: 'Dirección de obra · GBA',
      foto: 'https://images.unsplash.com/photo-1618566105831-d604c45a7316?auto=format&fit=crop&w=320&q=80',
      cita: '[Maqueta UX] "La automatización de documentación empuja a revisar qué parte del trabajo de un estudio depende de horas de dibujo y cuál de criterio en obra."',
      estado: 'maqueta'
    },
    {
      id: 'voz-maqueta-03',
      nombre: 'Estudio C',
      rol: 'Proyecto y gestión · Buenos Aires',
      foto: 'https://images.unsplash.com/photo-1506863530036-1efeddceb993?auto=format&fit=crop&w=320&q=80',
      cita: '[Maqueta UX] "Publicar la brecha entre honorario sugerido y honorario cobrado ordena una conversación que hoy ocurre solo en privado."',
      estado: 'maqueta'
    },
    {
      id: 'voz-maqueta-04',
      nombre: 'Estudio D',
      rol: 'Rehabilitación urbana · CABA',
      foto: 'https://images.unsplash.com/photo-1636153279424-cb5d1e00f5a2?auto=format&fit=crop&w=320&q=80',
      cita: '[Maqueta UX] "Trabajar sobre preexistencias obliga a leer medianeras, humedades y flujo de caja desde el primer croquis."',
      estado: 'maqueta'
    },
    {
      id: 'voz-maqueta-05',
      nombre: 'Docente de taller',
      rol: 'Cátedra de Proyecto · Área Metropolitana',
      foto: 'https://images.unsplash.com/photo-1766964855974-1dfcf5107823?auto=format&fit=crop&w=320&q=80',
      cita: '[Maqueta UX] "El taller necesita cruzar proyecto con contratos, costos de obra y herramientas de IA que los estudiantes ya usan fuera del aula."',
      estado: 'maqueta'
    },
    {
      id: 'voz-maqueta-06',
      nombre: 'Estudiante 5.º año',
      rol: 'Borde facultad / estudio · Buenos Aires',
      foto: 'https://images.unsplash.com/photo-1620332981233-fc3fa893bfb5?auto=format&fit=crop&w=320&q=80',
      cita: '[Maqueta UX] "Salir de la facultad sabiendo qué cobra un estudio y cómo se sostiene una obra cambia las decisiones laborales desde el primer año."',
      estado: 'maqueta'
    }
  ],

  items: [
    /* ========================================================================
       01 · IDENTIDAD FIJA (cat: 'all')
       ======================================================================== */
    {
      id: 'inicio-jano',
      num: '01',
      cat: 'all',
      catLabel: 'Archivo',
      eje: 'Institucional',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 0,
      tipo: 'brand',
      superficie: 'c-bone',
      titulo: 'POSMODERNECES',
      subtitulo: 'Archivo abierto de arquitectura, obra, honorarios e IA desde Buenos Aires.',
      datoIndice: 'Archivo abierto · Buenos Aires 2027',
      conflictoVinculo: null,
      sellos: ['BUENOS AIRES', 'ARCHIVO ABIERTO'],
      ticker: ['Obras', 'Voces', 'Ahora', 'Tesis'],
      footerLeft: 'Buenos Aires, Archivo',
      footerRight: '2027'
    },

    /* ========================================================================
       02–06 · OBRAS (4 fichas + 1 módulo comparador interactivo)
       ======================================================================== */
    {
      id: 'obra-01-chacarita-ph',
      num: '02',
      cat: 'obras',
      catLabel: 'Obras',
      eje: 'Construcción',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Slot reservado para Obra #01 (reemplazar por ficha real verificada)',
      colDesktop: 0,
      tipo: 'obra',
      superficie: 'c-bone',
      titulo: 'PH Chacarita: reciclaje estructural con patio de 9 m²',
      subtitulo: 'Chacarita · 142 m² · Reciclaje',
      datoIndice: '142 m² · USD 1.180/m² (maqueta)',
      conflictoVinculo: null,
      ratio: '45',
      estudio: 'Estudio Maqueta A',
      fotografia: 'Archivo Maqueta (reemplazar por crédito autorizado Ley 11.723)',
      lecturaEditorial: 'Abrir un patio central de 9 m² resolvió iluminación natural y ventilación cruzada conservando muros portantes existentes. La intervención evitó demoliciones innecesarias y redujo partidas húmedas mediante una losa metálica liviana apoyada sobre la estructura original.',
      slides: [
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1795257854646-866a15a7d5eb?auto=format&fit=crop&w=1000&q=80',
          alt: 'Patio interior con luz natural y muros de hormigón (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1783990349147-906f62b882c1?auto=format&fit=crop&w=1000&q=80',
          alt: 'Interior rehabilitado con carpinterías y luz lateral (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Lámina esquemática de corte constructivo: patio central de 9 m² y ventilación cruzada',
          credito: 'Esquema editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="400" fill="#F5DF2E"/><g stroke="#121211" fill="none"><rect x="24" y="24" width="272" height="352" stroke-width="1.5"/><line x1="24" y1="68" x2="296" y2="68" stroke-width="1"/><rect x="44" y="102" width="232" height="136" stroke-width="2"/><rect x="128" y="102" width="64" height="136" fill="#FAF9F6" stroke-width="2"/><line x1="128" y1="102" x2="192" y2="238" stroke-width="1" stroke-dasharray="4 4"/><line x1="192" y1="102" x2="128" y2="238" stroke-width="1" stroke-dasharray="4 4"/><line x1="44" y1="170" x2="276" y2="170" stroke-width="1.5" stroke-dasharray="6 3"/><path d="M 62 152 L 116 152 M 110 147 L 116 152 L 110 157" stroke-width="1.8"/><path d="M 204 152 L 258 152 M 252 147 L 258 152 L 252 157" stroke-width="1.8"/><line x1="128" y1="252" x2="192" y2="252" stroke-width="1.2"/><line x1="128" y1="247" x2="128" y2="257" stroke-width="1.2"/><line x1="192" y1="247" x2="192" y2="257" stroke-width="1.2"/></g><text x="36" y="51" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">OBRA 01 · CORTE ESQUEMÁTICO · MAQUETA</text><text x="160" y="268" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">PATIO 9 m²</text><text x="36" y="308" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">MENOS DEMOLICIÓN,</text><text x="36" y="335" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">MÁS CRITERIO</text><text x="36" y="362" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">CONSTRUCTIVO.</text></svg>'
        }
      ],
      fichaTecnica: {
        superficie: '142 m² cubiertos + 9 m² patio (maqueta)',
        costo: {
          monto: '1.180 / m²',
          moneda: 'USD',
          fecha: '11/2026',
          tipoCambio: 'MEP $1.140 (parámetro de maqueta)'
        },
        constructor: 'Constructora Maqueta SRL',
        visita: 'Realizada en obra terminada (maqueta)',
        usuarios: 'no informado',
        fuenteExterna: 'Índice CAC noviembre 2026 · Referencia comparativa de costo (maqueta)'
      },
      derechoAReplica: {
        estado: 'abierto',
        notaProtocolo: 'Estudio y fotografía autorizan el material (Ley 11.723) y verifican errores de hecho; la lectura editorial corre por cuenta de POSMODERNECES. Este bloque permanece abierto a réplica con igual visibilidad.',
        replicaEstudio: null
      }
    },

    {
      id: 'obra-02-tigre-madera',
      num: '03',
      cat: 'obras',
      catLabel: 'Obras',
      eje: 'Construcción',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Demuestra estándar "no informado" cuando falta costo confirmado',
      colDesktop: 1,
      tipo: 'obra',
      superficie: 'c-bone',
      titulo: 'Pabellón de pino laminado montado en 21 días',
      subtitulo: 'Tigre · 210 m² · Madera y montaje en seco',
      datoIndice: '210 m² · Costo: no informado',
      conflictoVinculo: null,
      ratio: '11',
      estudio: 'Estudio Maqueta B',
      fotografia: 'Archivo Maqueta (reemplazar por crédito autorizado Ley 11.723)',
      lecturaEditorial: 'Modular la grilla estructural desde el largo comercial de la viga de pino laminado redujo descartes en taller y ordenó toda la secuencia de montaje en seco. El costo total permanece consignado como no informado hasta contar con documentación respaldatoria verificable.',
      slides: [
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1793373682560-a2cc4478a7bb?auto=format&fit=crop&w=1000&q=80',
          alt: 'Estructura contemporánea de madera laminada (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1768471125958-78556538fadc?auto=format&fit=crop&w=1000&q=80',
          alt: 'Detalle de ensamble en taller y vigas de madera (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Lámina de modulación estructural en pino laminado: pórticos cada 3,60 m',
          credito: 'Esquema editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="320" fill="#00A859"/><g stroke="#121211" fill="none"><rect x="22" y="22" width="276" height="276" stroke-width="1.5"/><line x1="22" y1="62" x2="298" y2="62" stroke-width="1"/><line x1="46" y1="92" x2="274" y2="92" stroke-width="3"/><line x1="46" y1="186" x2="274" y2="186" stroke-width="2"/><line x1="56" y1="92" x2="56" y2="186" stroke-width="3"/><line x1="126" y1="92" x2="126" y2="186" stroke-width="3"/><line x1="196" y1="92" x2="196" y2="186" stroke-width="3"/><line x1="266" y1="92" x2="266" y2="186" stroke-width="3"/><line x1="56" y1="92" x2="126" y2="186" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="196" y1="92" x2="266" y2="186" stroke-width="1.2" stroke-dasharray="4 3"/></g><text x="34" y="47" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">OBRA 02 · MÓDULO 3,60 m · MAQUETA</text><text x="34" y="232" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">21 DÍAS EN SECO,</text><text x="34" y="259" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">VIGA COMERCIAL</text><text x="34" y="284" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">COSTO DE OBRA: NO INFORMADO</text></svg>'
        }
      ],
      fichaTecnica: {
        superficie: '210 m² cubiertos (maqueta)',
        costo: 'no informado',
        constructor: 'Carpintería Industrial Maqueta SA',
        visita: 'Realizada durante montaje en seco (maqueta)',
        usuarios: 'Entrevista breve con comitente tras seis meses de uso (maqueta)',
        fuenteExterna: 'Ficha técnica de proveedor de madera laminada local (maqueta)'
      },
      derechoAReplica: {
        estado: 'abierto',
        notaProtocolo: 'Estudio y fotografía autorizan el material (Ley 11.723) y verifican errores de hecho; la lectura editorial corre por cuenta de POSMODERNECES. Este bloque permanece abierto a réplica con igual visibilidad.',
        replicaEstudio: null
      }
    },

    {
      id: 'obra-03-villacrespo-866',
      num: '04',
      cat: 'obras',
      catLabel: 'Obras',
      eje: 'Sociedad y política',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Slot reservado para ficha completa sobre lote porteño 8,66 m',
      colDesktop: 2,
      tipo: 'obra',
      superficie: 'c-bone',
      titulo: 'Vivienda multifamiliar en lote porteño de 8,66 m',
      subtitulo: 'Villa Crespo · 680 m² · Vivienda',
      datoIndice: '680 m² · 6 unidades · Lote 8,66 m',
      conflictoVinculo: null,
      ratio: '45',
      estudio: 'Estudio Maqueta C',
      fotografia: 'Archivo Maqueta (reemplazar por crédito autorizado Ley 11.723)',
      lecturaEditorial: 'Al desplazar el núcleo circulatorio hacia la medianera y convertir los descansos en expansiones semicubiertas, las seis unidades consiguen ventilación cruzada real dentro de un lote estándar de 8,66 m. La decisión resignó superficie vendible de folleto para bajar costos de climatización y mantenimiento.',
      slides: [
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1659259540483-b3772a8651d5?auto=format&fit=crop&w=1000&q=80',
          alt: 'Fachada de edificio de hormigón con expansiones vegetales (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?auto=format&fit=crop&w=1000&q=80',
          alt: 'Geometría de fachada urbana y modulación de aventanamientos (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Planta tipo esquemática sobre lote porteño de 8,66 m con núcleo lateral y patio',
          credito: 'Esquema editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="400" fill="#1D4ED8"/><g stroke="#FFFFFF" fill="none"><rect x="24" y="24" width="272" height="352" stroke-width="1.5"/><line x1="24" y1="68" x2="296" y2="68" stroke-width="1"/><rect x="74" y="96" width="172" height="162" stroke-width="2"/><rect x="74" y="96" width="44" height="162" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="118" y="150" width="128" height="48" fill="#FAF9F6" stroke="#FFFFFF" stroke-width="2"/><line x1="74" y1="274" x2="246" y2="274" stroke-width="1.2"/><line x1="74" y1="269" x2="74" y2="279" stroke-width="1.2"/><line x1="246" y1="269" x2="246" y2="279" stroke-width="1.2"/></g><text x="36" y="51" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#FFFFFF">OBRA 03 · PLANTA LOTE 8,66 m · MAQUETA</text><text x="182" y="178" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">PATIO COMÚN</text><text x="160" y="290" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#FFFFFF">8,66 m ENTRE MEDIANERAS</text><text x="36" y="330" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#FFFFFF">VENTILAR Y HABITAR</text><text x="36" y="357" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#FFFFFF">EN 8,66 METROS.</text></svg>'
        }
      ],
      fichaTecnica: {
        superficie: '680 m² cubiertos + 115 m² semicubiertos (maqueta)',
        costo: {
          monto: '1.340 / m²',
          moneda: 'USD',
          fecha: '10/2026',
          tipoCambio: 'MEP $1.125 (parámetro de maqueta)'
        },
        constructor: 'Empresa Constructora Maqueta SRL',
        visita: 'Realizada con edificio habitado (maqueta)',
        usuarios: 'Dos entrevistas breves a residentes sobre ventilación y expensas (maqueta)',
        fuenteExterna: 'Plano municipal registrado y comparativa de expensas del barrio (maqueta)'
      },
      derechoAReplica: {
        estado: 'abierto',
        notaProtocolo: 'Estudio y fotografía autorizan el material (Ley 11.723) y verifican errores de hecho; la lectura editorial corre por cuenta de POSMODERNECES. Este bloque permanece abierto a réplica con igual visibilidad.',
        replicaEstudio: null
      }
    },

    {
      id: 'obra-04-barracas-galpon',
      num: '05',
      cat: 'obras',
      catLabel: 'Obras',
      eje: 'Economía y oficio',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Slot reservado para obra por etapas y flujo de caja',
      colDesktop: 3,
      tipo: 'obra',
      superficie: 'c-bone',
      titulo: 'Galpón textil en tres etapas por flujo de caja',
      subtitulo: 'Barracas · 540 m² · Rehabilitación productiva',
      datoIndice: '540 m² · 3 etapas · Habitable mes 4',
      conflictoVinculo: null,
      ratio: '11',
      estudio: 'Estudio Maqueta D',
      fotografia: 'Archivo Maqueta (reemplazar por crédito autorizado Ley 11.723)',
      lecturaEditorial: 'Proyectar por etapas atadas al flujo de caja del comitente permitió ocupar el galpón desde el cuarto mes con la cubierta diente de sierra ya impermeabilizada. Las cajas livianas interiores se ejecutaron después en seco, evitando frenar la operación productiva.',
      slides: [
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1782706946527-dbedfa3e6e32?auto=format&fit=crop&w=1000&q=80',
          alt: 'Nave industrial rehabilitada con estructura metálica vista (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1784434597704-4f85599e70c1?auto=format&fit=crop&w=1000&q=80',
          alt: 'Espacio de trabajo contemporáneo montado en seco (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro autorizado Ley 11.723)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Esquema de ejecución en tres etapas: cubierta, infraestructura y cajas livianas',
          credito: 'Esquema editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="320" fill="#121211"/><g stroke="#FAF9F6" fill="none"><rect x="22" y="22" width="276" height="276" stroke-width="1.5"/><line x1="22" y1="62" x2="298" y2="62" stroke-width="1"/><path d="M 46 130 L 92 98 L 92 130 L 138 98 L 138 130 L 184 98 L 184 130 L 230 98 L 230 130 L 274 98 L 274 130" stroke="#F5DF2E" stroke-width="2.2"/><rect x="46" y="130" width="228" height="68" stroke-width="1.5"/><rect x="62" y="148" width="58" height="50" fill="#6B2BFF" stroke="#FAF9F6" stroke-width="1.5"/><rect x="132" y="148" width="58" height="50" fill="#FF3B00" stroke="#FAF9F6" stroke-width="1.5"/><rect x="202" y="148" width="58" height="50" fill="#1D4ED8" stroke="#FAF9F6" stroke-width="1.5"/></g><text x="34" y="47" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#F5DF2E">OBRA 04 · 3 ETAPAS · MAQUETA</text><text x="91" y="177" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="10" fill="#FFFFFF">E1</text><text x="161" y="177" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="10" fill="#121211">E2</text><text x="231" y="177" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="10" fill="#FFFFFF">E3</text><text x="34" y="242" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#FFFFFF">EL PRESUPUESTO</text><text x="34" y="268" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#FFFFFF">TAMBIÉN SE DISEÑA.</text></svg>'
        }
      ],
      fichaTecnica: {
        superficie: '540 m² totales en tres etapas (maqueta)',
        costo: {
          monto: '790 / m²',
          moneda: 'USD',
          fecha: '09/2026',
          tipoCambio: 'MEP $1.095 (parámetro de maqueta)'
        },
        constructor: 'Contratación por gremios con dirección ejecutiva (maqueta)',
        visita: 'Realizada al cierre de Etapa 2 (maqueta)',
        usuarios: 'Consulta al equipo del taller textil en actividad (maqueta)',
        fuenteExterna: 'Planilla comparativa de presupuestos de cubierta e instalaciones (maqueta)'
      },
      derechoAReplica: {
        estado: 'abierto',
        notaProtocolo: 'Estudio y fotografía autorizan el material (Ley 11.723) y verifican errores de hecho; la lectura editorial corre por cuenta de POSMODERNECES. Este bloque permanece abierto a réplica con igual visibilidad.',
        replicaEstudio: null
      }
    },

    {
      id: 'obra-comparador-memoria',
      num: '06',
      cat: 'obras',
      catLabel: 'Obras',
      eje: 'Construcción',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 1,
      tipo: 'modulo-comparador-obra',
      superficie: 'c-bone',
      titulo: 'Memoria de prensa vs. Lectura POSMODERNECES',
      subtitulo: 'Criterio editorial v1.0 · Deslizá para contrastar el comunicado con el dato',
      datoIndice: 'Comparador interactivo · 3 casos v1.0',
      conflictoVinculo: null,
      descripcion: 'Ninguna obra entra al archivo repitiendo comunicados lavados que describen lo obvio. Deslizá el divisor para comparar el lenguaje de prensa habitual frente a una lectura verificable sobre implantación, estructura y presupuesto.',
      casos: [
        {
          id: 'implantacion',
          etiqueta: 'Implantación',
          titulo: 'Par oficial SI / NO del Manifiesto v1.0',
          prensa: 'El volumen se inserta en el lote e iguala la altura de vecinos.',
          lecturaPosmo: 'El proyecto resignó superficie vendible para abrir un patio común, bajó costos de estructura y mejoró la ventilación.',
          datoVerificable: 'Criterio v1.0: medir qué se resignó, qué costo bajó y qué ganó el uso cotidiano.'
        },
        {
          id: 'estructura',
          etiqueta: 'Estructura',
          titulo: 'Del adjetivo material al largo comercial',
          prensa: 'Una estructura noble de madera dialoga con el entorno y genera calidez espacial.',
          lecturaPosmo: 'Fijar pórticos cada 3,60 m a partir del largo comercial de la viga evitó cortes en obra, redujo desperdicio y permitió montar la cubierta en 21 días en seco.',
          datoVerificable: 'Dato exigible: luz estructural, sistema de montaje, plazo real y contratista.'
        },
        {
          id: 'presupuesto',
          etiqueta: 'Presupuesto',
          titulo: 'De la optimización abstracta al flujo de caja',
          prensa: 'La intervención optimiza los recursos disponibles con una estética austera y honesta.',
          lecturaPosmo: 'Dividir la obra en tres etapas permitió habilitar el espacio al cuarto mes y sostener el costo por m² con precios fechados y tipo de cambio declarado.',
          datoVerificable: 'Dato exigible: monto por m², moneda, fecha, tipo de cambio o registro explícito como no informado.'
        }
      ]
    },

    /* ========================================================================
       07–10 · VOCES (3 entrevistas/piezas + 1 selector de 6 perfiles)
       ======================================================================== */
    {
      id: 'voces-001-jacubovich',
      num: '07',
      cat: 'voces',
      catLabel: 'Voces',
      eje: 'Construcción',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Agenda en preparación (sin citas grabadas todavía)',
      colDesktop: 1,
      tipo: 'entrevista',
      superficie: 'c-bone',
      titulo: 'Entrevista #001 · Ariel Jacubovich (Agenda lanzamiento)',
      subtitulo: 'Voces · Mesa Abierta en 5 actos · En preparación',
      datoIndice: 'Entrevista #001 · Vínculo AJOA declarado',
      conflictoVinculo: {
        texto: 'Declaración de vínculo: Nicolás O. Robledo (director editorial de POSMODERNECES) integra actualmente el estudio AJOA. Esta pieza se publica con declaración visible al inicio y revisión editorial a cargo de un colaborador externo.',
        revisorEdicion: 'Colaborador externo asignado (se consigna nombre completo al publicar)'
      },
      ratio: '45',
      invitado: 'Ariel Jacubovich (AJOA) — Agenda en preparación',
      formato: 'Mesa Abierta · 5 actos (25 a 30 min) + Ficha de Obra',
      bajada: 'Estructura de conversación prevista para el lanzamiento del archivo: cruce entre oficio cotidiano en estudio, docencia, uso real de herramientas digitales y lectura constructiva de una obra seleccionada. Este bloque muestra únicamente la agenda de preparación y no contiene citas atribuidas.',
      bloques: [
        'Acto 1 — Presentación cruzada seca (2 min): en qué problema concreto está trabajando hoy su mesa de estudio.',
        'Acto 2 — La noticia de IA de la semana (4 min): reacción abierta frente a un caso actual de tecnología aplicada al oficio.',
        'Acto 3 — Herramientas de lunes a la mañana (6 min): qué entra hoy en el flujo del estudio y dónde se marcan límites.',
        'Acto 4 — Obra desde lo constructivo (12 min): decisiones técnicas, restricciones y aprendizajes vinculados a su Ficha de Obra en Web.',
        'Acto 5 — Ping pong de cierre (3 min): cinco definiciones breves sobre formación, clichés disciplinares y ciudad.'
      ],
      slides: [
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1736942901765-88ae15aeed55?auto=format&fit=crop&w=1000&q=80',
          alt: 'Mesa de trabajo de arquitectura con planos y maquetas (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro propio de grabación)',
          etiquetaIA: null
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1772442198907-765685249ea4?auto=format&fit=crop&w=1000&q=80',
          alt: 'Espacio de taller y biblioteca en estudio (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro propio de grabación)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Estructura gráfica de los 5 actos de Entrevista #001 con declaración de vínculo',
          credito: 'Lámina editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="400" fill="#FF3B00"/><g stroke="#121211" fill="none"><rect x="24" y="24" width="272" height="352" stroke-width="1.5"/><line x1="24" y1="68" x2="296" y2="68" stroke-width="1"/><line x1="36" y1="126" x2="284" y2="126" stroke-width="1"/><line x1="36" y1="168" x2="284" y2="168" stroke-width="1"/><line x1="36" y1="210" x2="284" y2="210" stroke-width="1"/><line x1="36" y1="252" x2="284" y2="252" stroke-width="1"/></g><text x="36" y="51" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">VOCES · ENTREVISTA #001 · AGENDA</text><text x="36" y="114" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="12" fill="#121211">01 · Mesa de trabajo hoy (2 min)</text><text x="36" y="156" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="12" fill="#121211">02 · Noticia IA de la semana (4 min)</text><text x="36" y="198" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="12" fill="#121211">03 · Herramientas reales (6 min)</text><text x="36" y="240" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="12" fill="#121211">04 · Obra y construcción (12 min)</text><text x="36" y="282" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="12" fill="#121211">05 · Ping pong de cierre (3 min)</text><text x="36" y="334" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">PROCESO, DOCENCIA</text><text x="36" y="361" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="22" fill="#121211">Y OFICIO HOY.</text></svg>'
        }
      ],
      notaProtocolo: 'Consentimiento de 4 líneas previo a grabar (registro, desgrabación asistida con IA, atribución y plazo de retiro). En Instagram Collab el invitado chequea únicamente errores de hecho; si declina Collab, se publica de forma independiente.'
    },

    {
      id: 'voces-archivo-retratos',
      num: '08',
      cat: 'voces',
      catLabel: 'Voces',
      eje: 'Economía y oficio',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · 6 perfiles genéricos listos para reemplazar por citas verificadas',
      colDesktop: 2,
      tipo: 'voces-carrusel',
      superficie: 'c-bone',
      titulo: 'Voces del archivo',
      subtitulo: 'Seis perfiles genéricos en prueba UX · Reemplazo 1 a 1 con consentimiento',
      datoIndice: '6 perfiles · Citas en maqueta UX',
      conflictoVinculo: null,
      descripcion: 'Selector táctil de seis voces de estudios, cátedras y estudiantes. Las frases visibles son marcadores de maqueta UX y se reemplazan únicamente por testimonios grabados con consentimiento escrito de cuatro líneas.'
    },

    {
      id: 'voces-002-bim-remoto',
      num: '09',
      cat: 'voces',
      catLabel: 'Voces',
      eje: 'IA y tecnología',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Modelo de artículo firmado con filtro anti-autopromoción',
      colDesktop: 0,
      tipo: 'entrevista',
      superficie: 'c-bone',
      titulo: 'Exportar documentación BIM en dólares desde Buenos Aires',
      subtitulo: 'Voces · Artículo firmado modelo · Remoto BIM',
      datoIndice: 'Remoto BIM · Producción sin pisar obra',
      conflictoVinculo: null,
      ratio: '11',
      invitado: 'Estudio Maqueta · Equipo BIM exportador (perfil ficticio)',
      formato: 'Artículo firmado en Voces · Autocrítica y números de estructura',
      bajada: 'Radiografía editorial sobre equipos argentinos que modelan y documentan para estudios del exterior sin visitar obra: ventajas de escala, techo salarial cuando se compite solo por hora de producción y qué capacidades técnicas retienen margen frente a la automatización.',
      bloques: [
        'Estructura real del encargo: diferencia entre modelado LOD 300 repetitivo y coordinación interdisciplinaria con criterio constructivo.',
        'Números de operación: estructura de costos en pesos, facturación en divisas, rotación de perfiles iniciales y horas absorbidas en revisiones.',
        'Riesgo a 36 meses: cómo cambia el contrato cuando el estudio contratante adopta automatización de planillas y cómputos.'
      ],
      slides: [
        {
          tipo: 'svg',
          alt: 'Esquema de flujo remoto BIM entre Buenos Aires y obra en el exterior',
          credito: 'Diagrama editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="320" fill="#6B2BFF"/><g stroke="#FFFFFF" fill="none"><rect x="22" y="22" width="276" height="276" stroke-width="1.5"/><line x1="22" y1="62" x2="298" y2="62" stroke-width="1"/><rect x="42" y="92" width="94" height="66" stroke-width="2"/><rect x="184" y="92" width="94" height="66" stroke-width="2"/><path d="M 136 116 L 184 116 M 176 110 L 184 116 L 176 122" stroke="#F5DF2E" stroke-width="2"/><path d="M 184 138 L 136 138 M 144 132 L 136 138 L 144 144" stroke-width="1.5" stroke-dasharray="4 3"/></g><text x="34" y="47" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#FFFFFF">VOCES · REMOTO BIM · MAQUETA</text><text x="89" y="122" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#FFFFFF">BUENOS AIRES</text><text x="89" y="139" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-size="10" fill="#F5DF2E">Modelo / Docs</text><text x="231" y="122" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#FFFFFF">EXTERIOR</text><text x="231" y="139" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-size="10" fill="#F5DF2E">Obra / Decisión</text><text x="34" y="218" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#FFFFFF">EXPORTAR PLANOS</text><text x="34" y="245" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#FFFFFF">SIN PISAR OBRA:</text><text x="34" y="272" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#F5DF2E">¿HASTA CUÁNDO?</text></svg>'
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1768471125958-78556538fadc?auto=format&fit=crop&w=1000&q=80',
          alt: 'Mesa técnica de coordinación y documentación (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro verificado)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Filtro editorial de Voces: cero autopromoción, datos y autocrítica de proceso',
          credito: 'Protocolo POSMODERNECES (v1.0)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="320" fill="#FAF9F6"/><g stroke="#121211" fill="none"><rect x="22" y="22" width="276" height="276" stroke-width="1.5"/><line x1="22" y1="62" x2="298" y2="62" stroke-width="1"/><line x1="36" y1="138" x2="284" y2="138" stroke-width="1"/><line x1="36" y1="204" x2="284" y2="204" stroke-width="1"/></g><text x="34" y="47" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">FILTRO EDITORIAL · VOCES v1.0</text><text x="36" y="102" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="18" fill="#121211">1. PROBLEMA VERIFICABLE</text><text x="36" y="124" font-family="SuisseIntl, sans-serif" font-size="12" fill="#52524D">Qué restricción real enfrentó el equipo.</text><text x="36" y="170" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="18" fill="#121211">2. NÚMEROS Y CONTEXTO</text><text x="36" y="192" font-family="SuisseIntl, sans-serif" font-size="12" fill="#52524D">Horas, tarifas y límites operativos.</text><text x="36" y="236" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="18" fill="#FF3B00">3. CERO AUTOPROMOCIÓN</text><text x="36" y="258" font-family="SuisseIntl, sans-serif" font-size="12" fill="#52524D">Autocrítica concreta por encima del relato comercial.</text></svg>'
        }
      ],
      notaProtocolo: 'En Voces, todo texto firmado por un estudio debe aportar un problema verificable, datos de proceso o autocrítica concreta. Las piezas promocionales quedan excluidas.'
    },

    {
      id: 'voces-003-catedra-mesa',
      num: '10',
      cat: 'voces',
      catLabel: 'Voces',
      eje: 'Sociedad y política',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Formato contrapunto academia y ejercicio (Pregunta 02)',
      colDesktop: 3,
      tipo: 'entrevista',
      superficie: 'c-bone',
      titulo: 'Del taller universitario a la mesa de trabajo 2027',
      subtitulo: 'Voces · Contrapunto docente y estudiante · Pregunta 02',
      datoIndice: 'Pregunta 02 · Formación vs. estudio 2027',
      conflictoVinculo: null,
      ratio: '45',
      invitado: 'Contrapunto Maqueta · Docente de taller y estudiante de 5.º año',
      formato: 'Contrapunto a dos voces · Formación y ejercicio inicial',
      bajada: 'Cruce directo sobre la Pregunta 02: qué arquitectos estamos formando hoy y qué distancia existe entre la entrega académica de taller y las exigencias técnicas, presupuestarias y digitales de un estudio en 2027.',
      bloques: [
        'Qué se evalúa en una entrega de taller frente a qué define la viabilidad de una obra construida.',
        'Uso real de IA en la cursada: qué está prohibido en papel, qué se usa en la práctica y qué exige criterio docente explícito.',
        'Primeros dos años de ejercicio: contratos, cómputos, trato con gremios y autonomía económica.'
      ],
      slides: [
        {
          tipo: 'svg',
          alt: 'Lámina editorial Pregunta 02: taller universitario frente a mesa de estudio 2027',
          credito: 'Lámina editorial POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="400" fill="#121211"/><g stroke="#FAF9F6" fill="none"><rect x="24" y="24" width="272" height="352" stroke-width="1.5"/><line x1="24" y1="68" x2="296" y2="68" stroke-width="1"/><line x1="160" y1="90" x2="160" y2="254" stroke="#F5DF2E" stroke-width="2" stroke-dasharray="5 4"/><rect x="42" y="108" width="98" height="122" stroke-width="1.5"/><rect x="180" y="108" width="98" height="122" stroke="#F5DF2E" stroke-width="1.5"/></g><text x="36" y="51" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#F5DF2E">VOCES · PREGUNTA 02 · MAQUETA</text><text x="91" y="154" text-anchor="middle" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="15" fill="#FFFFFF">TALLER</text><text x="91" y="176" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-size="11" fill="#FAF9F6">Entrega / Idea</text><text x="91" y="194" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-size="11" fill="#FAF9F6">Lote abstracto</text><text x="229" y="154" text-anchor="middle" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="15" fill="#F5DF2E">ESTUDIO</text><text x="229" y="176" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-size="11" fill="#FAF9F6">Obra / Costos</text><text x="229" y="194" text-anchor="middle" font-family="SuisseIntl, sans-serif" font-size="11" fill="#FAF9F6">Plazo / Gremio</text><text x="36" y="302" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#FFFFFF">¿QUÉ ARQUITECTOS</text><text x="36" y="328" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#FFFFFF">ESTAMOS FORMANDO</text><text x="36" y="354" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="21" fill="#F5DF2E">PARA 2027?</text></svg>'
        },
        {
          tipo: 'foto',
          src: 'https://images.unsplash.com/photo-1736942901765-88ae15aeed55?auto=format&fit=crop&w=1000&q=80',
          alt: 'Mesa de taller con planos desplegados (imagen de maqueta)',
          credito: 'Foto de maqueta UX (reemplazar por registro propio en cátedra)',
          etiquetaIA: null
        },
        {
          tipo: 'svg',
          alt: 'Esquema de las tres preguntas del contrapunto académico',
          credito: 'Guía POSMODERNECES (maqueta)',
          etiquetaIA: null,
          svg: '<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="400" fill="#FAF9F6"/><g stroke="#121211" fill="none"><rect x="24" y="24" width="272" height="352" stroke-width="1.5"/><line x1="24" y1="68" x2="296" y2="68" stroke-width="1"/><line x1="36" y1="160" x2="284" y2="160" stroke-width="1"/><line x1="36" y1="258" x2="284" y2="258" stroke-width="1"/></g><text x="36" y="51" font-family="SuisseIntl, sans-serif" font-weight="600" font-size="11" fill="#121211">CONTRAPUNTO · 3 EJES · MAQUETA</text><text x="36" y="110" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="18" fill="#121211">01 · PROYECTO Y COSTO</text><text x="36" y="136" font-family="SuisseIntl, sans-serif" font-size="12" fill="#52524D">Cuándo entra el presupuesto en el taller.</text><text x="36" y="206" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="18" fill="#121211">02 · IA EN CURSADA</text><text x="36" y="232" font-family="SuisseIntl, sans-serif" font-size="12" fill="#52524D">Reglas claras frente a prohibiciones ciegas.</text><text x="36" y="304" font-family="Plaax, Arial Black, sans-serif" font-weight="800" font-size="18" fill="#1D4ED8">03 · SALIDA LABORAL</text><text x="36" y="330" font-family="SuisseIntl, sans-serif" font-size="12" fill="#52524D">Qué habilidades sostienen honorarios dignos.</text></svg>'
        }
      ],
      notaProtocolo: 'Si esta pieza involucra la cátedra donde Nicolás O. Robledo ejerce como ayudante en UNSAM, se activa automáticamente la declaración de vínculo al inicio y la revisión de edición por un colaborador.'
    },

    /* ========================================================================
       11–14 · AHORA (4 notas IA/coyuntura con Termómetro interactivo)
       ======================================================================== */
    {
      id: 'ahora-01-agentes-privacidad',
      num: '11',
      cat: 'ahora',
      catLabel: 'Ahora',
      eje: 'IA y tecnología',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Nota en redacción; cargar fuente primaria verificada antes de publicar',
      colDesktop: 0,
      tipo: 'ahora-ia',
      superficie: 'c-vermilion',
      titulo: 'Agentes autónomos y privacidad documental en estudios chicos',
      subtitulo: 'Tema 2027 · Ciberseguridad y documentación sensible',
      datoIndice: 'Termómetro IA · 82% cambio real',
      conflictoVinculo: null,
      resumen: 'Agentes autónomos ya auditan código y detectan brechas de seguridad en entornos empresariales, mientras muchos estudios suben pliegos licitatorios, planos y presupuestos de clientes a herramientas externas sin protocolo mínimo.',
      queCambia: 'Los equipos necesitan definir antes de cargar pliegos qué planos, presupuestos y datos de comitentes pueden salir del servidor local. Anonimizar planillas y revisar cláusulas de confidencialidad pasa a ser una rutina semanal de estudio.',
      realPct: 82,
      fuentePrimaria: 'Pendiente de enlace a informe primario de seguridad documental y fecha antes de pasar a real.'
    },

    {
      id: 'ahora-02-render-bait',
      num: '12',
      cat: 'ahora',
      catLabel: 'Ahora',
      eje: 'Construcción',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Nota en redacción; sumar caso comparado con corte 1:20 real',
      colDesktop: 2,
      tipo: 'ahora-ia',
      superficie: 'c-cobalt',
      titulo: 'La brecha del render-bait frente al corte constructivo 1:20',
      subtitulo: 'Tema 2027 · Imagen prometida vs. corte constructivo 1:20',
      datoIndice: 'Termómetro IA · 76% cambio real',
      conflictoVinculo: null,
      resumen: 'El render es una herramienta clave de proyecto y comunicación cuando responde a geometría construida y presupuesto verificado. El problema aparece en el "render-bait": piezas hiperatmosféricas que prometen soluciones imposibles de ejecutar con el pliego licitado.',
      queCambia: 'El render sigue cumpliendo una función valiosa para evaluar espacio y materialidad, siempre que acompañe un detalle verificable. Exigir cortes 1:20 y presupuesto de mantenimiento junto a cada pieza comercial frena promesas inviables en obra.',
      realPct: 76,
      fuentePrimaria: 'Pendiente de documentación comparada de concursos y obras locales antes de pasar a real.'
    },

    {
      id: 'ahora-03-bim-planillas',
      num: '13',
      cat: 'ahora',
      catLabel: 'Ahora',
      eje: 'IA y tecnología',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Nota en redacción; validar prueba cronometrada en estudio local',
      colDesktop: 3,
      tipo: 'ahora-ia',
      superficie: 'c-bone',
      titulo: 'Planillas BIM y cómputos automáticos comprimidos en minutos',
      subtitulo: 'Tema 2027 · Compresión de documentación ejecutiva base',
      datoIndice: 'Termómetro IA · 88% cambio real',
      conflictoVinculo: null,
      resumen: 'La nueva camada de integraciones sobre modelos BIM comprime horas completas de extracción de planillas, carpinterías y cómputos repetitivos. El impacto directo recae sobre los honorarios facturados por hora de dibujo y sobre las tareas de ingreso al estudio.',
      queCambia: 'Las rutinas conectadas a modelos BIM reducen drásticamente el tiempo de extracción de carpinterías, aberturas y planillas de locales. El rol inicial pasa de cargar datos repetitivos a auditar consistencia constructiva del modelo.',
      realPct: 88,
      fuentePrimaria: 'Pendiente de registro cronometrado verificable y documentación técnica de plugins BIM antes de pasar a real.'
    },

    {
      id: 'ahora-04-post-render-foto',
      num: '14',
      cat: 'ahora',
      catLabel: 'Ahora',
      eje: 'IA y tecnología',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Nota en redacción; cruzar con entrevistas a fotógrafos y visualizadores',
      colDesktop: 1,
      tipo: 'ahora-ia',
      superficie: 'c-bone',
      titulo: 'Post render: peso documental de la obra habitada frente a la imagen sintética',
      subtitulo: 'Tema 2027 · Del precedente de 1839 a la imagen sintética',
      datoIndice: 'Termómetro IA · 71% cambio real',
      conflictoVinculo: null,
      resumen: 'Cuando producir una imagen convincente en segundos tiende a costo cero, la visualización conserva su lugar como herramienta de proyecto pero deja de ser prueba suficiente de calidad edilicia. El registro documental de obra construida y habitada recupera peso probatorio.',
      queCambia: 'Cuando producir visualizaciones de alto impacto baja a pocos segundos, las imágenes previas a obra pierden capacidad probatoria por sí solas. Registrar obras terminadas, uso cotidiano y desgaste material vuelve a ser central para la credibilidad del estudio.',
      realPct: 71,
      fuentePrimaria: 'Pendiente de entrevistas primarias a fotógrafos de arquitectura y visualizadores antes de pasar a real.'
    },

    /* ========================================================================
       15–18 · TESIS (2 módulos interactivos + 2 fichas de investigación)
       ======================================================================== */
    {
      id: 'tesis-deshonorarios-sim',
      num: '15',
      cat: 'tesis',
      catLabel: 'Tesis',
      eje: 'Economía y oficio',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Método activo con parámetros ilustrativos hasta carga de tabla CPAU + relevamiento',
      colDesktop: 2,
      tipo: 'modulo-deshonorarios',
      superficie: 'c-dark',
      titulo: 'Deshonorarios: sugerido vs. cobrado en Buenos Aires',
      subtitulo: 'Escalímetro interactivo · Brecha de honorarios y horas no cobradas',
      datoIndice: 'Simulador · 3 tipos de encargo',
      conflictoVinculo: null,
      descripcion: 'Elegí el tipo de encargo, mové la superficie en m² y el porcentaje que realmente se cobra en calle para estimar la brecha frente al honorario sugerido de referencia y las horas trabajadas sin remunerar.',
      avisoIlustrativo: 'Valores ilustrativos de maqueta. Calibración definitiva pendiente con tabla vigente CPAU / honorario.app y primer relevamiento trimestral propio en Buenos Aires.',
      encargos: [
        {
          id: 'reforma-ph',
          nombre: 'Reforma PH',
          arancelRefPorM2Usd: 95,
          horasBasePorM2: 2.6,
          cobroTipicoPct: 58
        },
        {
          id: 'vivienda',
          nombre: 'Vivienda unifamiliar',
          arancelRefPorM2Usd: 115,
          horasBasePorM2: 3.1,
          cobroTipicoPct: 62
        },
        {
          id: 'bim-doc',
          nombre: 'Doc. BIM',
          arancelRefPorM2Usd: 38,
          horasBasePorM2: 1.1,
          cobroTipicoPct: 52
        }
      ]
    },

    {
      id: 'tesis-hipotesis-5a',
      num: '16',
      cat: 'tesis',
      catLabel: 'Tesis',
      eje: 'IA y tecnología',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 1,
      tipo: 'modulo-hipotesis-5a',
      superficie: 'c-yellow',
      titulo: 'Hipótesis a 5 años: qué tarea se comprime y cuál gana peso',
      subtitulo: 'Tesis v1.0 · Clasificá 6 tareas del estudio porteño y contrastá nuestra hipótesis',
      datoIndice: 'Tesis v1.0 · 6 tareas clasificables',
      conflictoVinculo: null,
      descripcion: 'Tras 1839 la fotografía desplazó a oficios intermedios como los miniaturistas y los grabadores de reproducción. Clasificá estas seis tareas del estudio actual y compará tu lectura con nuestra hipótesis refutable a cinco años.',
      hipotesisResumen: 'En cinco años perderán valor económico la representación estándar y la documentación repetitiva, mientras ganarán peso el criterio constructivo verificable, la gestión de costos y obra, la lectura normativa situada y la dirección de procesos asistidos por IA.',
      queRefutaria: 'Qué refutaría esta tesis: que en cinco años los honorarios por dibujo y documentación base se recuperen de forma sostenida o que la adopción de IA en estudios porteños no reduzca la demanda de puestos iniciales dedicados a representación.',
      tareas: [
        {
          id: 'representacion-estandar',
          nombre: 'Representación estándar y vistas comerciales genéricas',
          posturaPosmo: 'comprime',
          explicacion: 'El costo marginal de generar imágenes convincentes cae con rapidez; la visualización sostiene valor cuando se integra a decisiones reales de proyecto.'
        },
        {
          id: 'documentacion-repetitiva',
          nombre: 'Documentación ejecutiva repetitiva y planillas de rutina',
          posturaPosmo: 'comprime',
          explicacion: 'Scripts BIM y asistentes de documentación reducen las horas dedicadas a tareas mecánicas de dibujo y tabulación.'
        },
        {
          id: 'computo-base',
          nombre: 'Cómputo métrico base extraído de modelos estructurados',
          posturaPosmo: 'comprime',
          explicacion: 'La extracción inicial se automatiza; el valor queda en auditar supuestos, mermas y precios reales de gremios.'
        },
        {
          id: 'criterio-constructivo',
          nombre: 'Criterio constructivo verificable y dirección en obra',
          posturaPosmo: 'gana',
          explicacion: 'Resolver encuentros, patologías, secuencia de gremios y desvíos en sitio exige responsabilidad técnica situada.'
        },
        {
          id: 'gestion-costos',
          nombre: 'Gestión de costos, flujo de caja y contratación por etapas',
          posturaPosmo: 'gana',
          explicacion: 'En contextos de precios cambiantes, ordenar presupuesto y etapas define si una obra llega a construirse.'
        },
        {
          id: 'lectura-normativa',
          nombre: 'Lectura normativa situada y dirección de procesos con IA',
          posturaPosmo: 'gana',
          explicacion: 'Interpretar código, trámites y criterios de verificación de salida determina la calidad y responsabilidad legal del estudio.'
        }
      ]
    },

    {
      id: 'tesis-80-amba',
      num: '17',
      cat: 'tesis',
      catLabel: 'Tesis',
      eje: 'Sociedad y política',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Investigación abierta; requiere verificación de fuente primaria AMBA antes de publicar',
      colDesktop: 3,
      tipo: 'tesis-articulo',
      superficie: 'c-bone',
      titulo: '80% de la ciudad fuera del circuito arquitectónico (bajada AMBA)',
      subtitulo: 'Tesis · Investigación en preparación · Pregunta 01',
      datoIndice: 'Investigación · Fuente primaria en chequeo',
      conflictoVinculo: null,
      resumen: 'La afirmación de que cerca del 80% de la ciudad construida se produce sin intervención de arquitectos circula como lugar común disciplinar. Esta investigación contrasta esa cifra con datos censales, permisos de obra y relevamientos reales del Área Metropolitana de Buenos Aires.',
      puntoClave: 'Separar mitos repetidos de datos verificables: dónde actúa efectivamente la matrícula profesional en el AMBA y qué prácticas de autoconstrucción, reforma informal y gestión técnica quedan fuera del radar académico.',
      preguntasClave: [
        'Qué porcentaje de los m² incorporados en CABA y partidos del conurbano cuenta con dirección profesional registrada.',
        'Qué parte del parque habitacional existente se transforma mediante reformas fuera de registro técnico y dirección profesional.',
        'Qué modelos de honorarios y asistencia parcial podrían acercar el oficio a esa demanda hoy desatendida.'
      ],
      fuenteEstado: 'En verificación primaria: cruce pendiente con Censo Nacional, registros municipales de permisos del AMBA y relevamientos de universidades públicas antes de pasar a estado real.'
    },

    {
      id: 'tesis-costo-estudio-2027',
      num: '18',
      cat: 'tesis',
      catLabel: 'Tesis',
      eje: 'Economía y oficio',
      estado: 'maqueta',
      avisoMaqueta: 'MAQUETA · Relevamiento presupuestario 2027 en preparación',
      colDesktop: 3,
      tipo: 'tesis-articulo',
      superficie: 'c-bone',
      titulo: 'Cuánto cuesta abrir y sostener un estudio chico en Buenos Aires (2027)',
      subtitulo: 'Tesis · Estructura de costos fijos antes y después de la IA',
      datoIndice: 'Costos fijos · Estudio 2 a 4 personas',
      conflictoVinculo: null,
      resumen: 'Comparativa abierta de los costos mensuales mínimos para sostener un estudio chico de dos a cuatro personas en Buenos Aires: alquiler, matrícula, cargas, licencias de software CAD/BIM y suscripciones de herramientas de IA.',
      puntoClave: 'Cuánto debe facturar realmente un estudio joven por mes para cubrir estructura, licencias legales y retiros dignos sin subsidiar la operación con horas no cobradas.',
      preguntasClave: [
        'Cuál es el peso real de licencias CAD/BIM/Adobe frente a un stack compacto asistido por IA en 2027.',
        'Cuántos m² de proyecto o dirección por trimestre exige el punto de equilibrio de un estudio de tres personas.',
        'Qué costos ocultos quedan afuera del presupuesto cuando se cotiza por debajo de los aranceles de referencia.'
      ],
      fuenteEstado: 'En relevamiento: presupuestos oficiales de software, valores de alquiler comercial CABA, matrícula CPAU y consulta anónima a estudios chicos antes de pasar a estado real.'
    },

    /* ========================================================================
       19–22 · NOSOTROS (4 tarjetas institucionales reales v1.0)
       ======================================================================== */
    {
      id: 'nosotros-texto-madre',
      num: '19',
      cat: 'nosotros',
      catLabel: 'Nosotros',
      eje: 'Institucional',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 0,
      tipo: 'institucional',
      superficie: 'c-bone',
      titulo: 'Texto Madre v1.0 · Preguntas y Ejes',
      subtitulo: 'Presentación oficial de POSMODERNECES (159 palabras)',
      datoIndice: 'Texto Madre v1.0 · 2 Preguntas · 4 Ejes',
      conflictoVinculo: null,
      heading: 'NOSOTROS',
      parrafos: [
        '“Uno debe ser de su época y hacer lo que ve”, dijo Manet en el siglo XIX (según Antonin Proust). En esa misma época la fotografía no mató a la pintura, pero sí desplazó a oficios intermedios enteros como los miniaturistas y los grabadores de reproducción.',
        'Hoy en arquitectura pasa algo comparable. El CAD, el render 3D y el BIM ya reorganizaron los estudios expulsando tareas hacia abajo; la IA acelera esa compresión sobre el dibujo, la visualización y la documentación base con los que ingresan los arquitectos jóvenes.',
        'POSMODERNECES usa la ironía del nombre para investigar desde Buenos Aires los números reales del oficio —honorarios cobrados, costos de obra y condiciones de trabajo—, analizar obras construidas con datos verificables y entrevistar a estudios y docentes sobre cómo cambia su práctica.',
        'Dos preguntas ordenan este archivo abierto: qué hacemos y qué impacto tiene, y qué arquitectos estamos formando para definir nuestro lugar mañana.'
      ],
      lista: [
        {
          etiqueta: 'Pregunta 01',
          texto: '¿Qué hacemos y qué impacto tiene?'
        },
        {
          etiqueta: 'Pregunta 02',
          texto: '¿Qué arquitectos estamos formando? ¿Responden al futuro que se avecina?'
        },
        {
          etiqueta: '4 Ejes editoriales',
          texto: 'Construcción · IA y tecnología · Sociedad y política · Economía y oficio.'
        }
      ],
      links: [
        {
          label: 'Ver presentación oficial (Google Slides)',
          href: 'https://docs.google.com/presentation/d/1cw3Gf-nUZ-2c6veHAtVZ-6J9gsbzqTGgE5_0Y3e3CRY/edit',
          externo: true
        }
      ],
      notaPie: 'Dirección editorial: Nicolás O. Robledo · Versión 1.0 · Buenos Aires',
      tall: true
    },

    {
      id: 'nosotros-transparencia-ia',
      num: '20',
      cat: 'nosotros',
      catLabel: 'Nosotros',
      eje: 'Institucional',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 1,
      tipo: 'institucional',
      superficie: 'c-dark',
      titulo: 'Transparencia de IA y separación comercial',
      subtitulo: 'Política pública v1.0 · Límites de IA, veda comercial y vínculos',
      datoIndice: 'Cero videos IA · Veda comercial 12 meses',
      conflictoVinculo: null,
      heading: 'Transparencia de IA y separación comercial',
      parrafos: [
        'La IA asiste en investigación, mantenimiento del archivo, desgrabaciones, auditoría entre modelos, borradores iniciales de guiones para Instagram y gráficos fijos de apoyo (Google Flow). La selección, edición y aprobación final son siempre humanas.',
        'POSMODERNECES corre completamente separado de la consultoría personal del director, con veda de 12 meses para ofrecer servicios a estudios nuevos publicados o entrevistados.'
      ],
      lista: [
        {
          etiqueta: 'Límites visuales',
          texto: 'Ningún video generado con IA. Si un gráfico fijo de apoyo pudiera confundirse con registro documental, lleva etiqueta visible dentro de la placa.'
        },
        {
          etiqueta: 'Rigor documental',
          texto: 'Nunca usamos IA para inventar citas, testimonios ni datos sin fuente primaria, ni para fabricar o alterar fotografías de obras construidas o retratos.'
        },
        {
          etiqueta: 'Auspicios',
          texto: 'Cero notas patrocinadas encubiertas. Todo auspicio futuro lleva etiqueta explícita y veto a marcas del rubro cubierto en la pieza.'
        },
        {
          etiqueta: 'Vínculos cercanos',
          texto: 'En piezas vinculadas a AJOA, la cátedra UNSAM, Open House BA o clientes recientes se declara el vínculo al inicio y un colaborador revisa la edición.'
        }
      ],
      notaPie: 'Política vigente v1.0 · Aplicada en Web e Instagram'
    },

    {
      id: 'nosotros-gobernanza-erratas',
      num: '21',
      cat: 'nosotros',
      catLabel: 'Nosotros',
      eje: 'Institucional',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 2,
      tipo: 'institucional',
      superficie: 'c-bone',
      titulo: 'Quién cobra hoy, colaboradores y Fe de Erratas',
      subtitulo: 'Gobernanza abierta v1.0 · Pausa académica y protocolo de corrección',
      datoIndice: 'Hoy nadie cobra · Fe de Erratas abierta',
      conflictoVinculo: null,
      heading: 'Quién cobra hoy, colaboradores y Fe de Erratas',
      parrafos: [
        'Por coherencia con nuestra investigación sobre honorarios, declaramos de forma pública que hoy nadie cobra en POSMODERNECES, incluida la dirección editorial de Nicolás O. Robledo.',
        'Cuando el medio genere ingresos etiquetados, primero se cubren costos fijos (dominio, alojamiento y licencias tipográficas) y el 50% del excedente neto se destina a una tarifa publicada de colaboraciones.'
      ],
      lista: [
        {
          etiqueta: 'Colaboraciones',
          texto: 'El aporte sin pago se limita a piezas firmadas puntuales con valor de portfolio, licencia no exclusiva y derecho a retirar la firma si la edición altera el sentido.'
        },
        {
          etiqueta: 'Pausa UNSAM',
          texto: 'Declaramos pausas limpias de publicación durante semanas críticas de parciales y entregas en la universidad.'
        },
        {
          etiqueta: 'Fe de Erratas',
          texto: 'Sin correcciones pendientes. Ante cualquier error factual se corrige en copy, comentario fijado en Instagram y registro abierto en esta Web.'
        }
      ],
      notaPie: 'Registro cronológico de Fe de Erratas activo desde el Día 1'
    },

    {
      id: 'nosotros-convocatoria',
      num: '22',
      cat: 'nosotros',
      catLabel: 'Nosotros',
      eje: 'Institucional',
      estado: 'real',
      avisoMaqueta: null,
      colDesktop: 3,
      tipo: 'convocatoria',
      superficie: 'c-bone',
      titulo: 'Convocatoria abierta · Obras y Voces',
      subtitulo: 'Envío de obras construidas, planimetría y artículos firmados',
      datoIndice: 'hola@posmoderneces.ar · @posmoderneces',
      conflictoVinculo: null,
      heading: '¿Tenés una obra o texto para el archivo?',
      bajada: 'Recibimos obras construidas con planimetría, datos de obra y contexto para Obras, y propuestas firmadas de estudios, docentes y estudiantes para Voces.',
      reglas: [
        'Estudio y fotógrafo autorizan el material por escrito (Ley 11.723) y verifican errores de hecho.',
        'La lectura editorial es independiente y cada ficha mantiene abierto el derecho a réplica con igual visibilidad.',
        'Todo dato de superficie, costo, constructor, visita o fuente que no esté verificado figura como no informado.',
        'En Voces, los artículos externos deben aportar un problema verificable, datos concretos o autocrítica de proceso.'
      ],
      contactoEmail: 'hola@posmoderneces.ar',
      contactoIg: '@posmoderneces'
    }
  ],

  /* ==========================================================================
     AHORA MURO · Cronología de coyuntura, IA y oficio (3 meses · 18 titulares)
     Estructura retrocompatible agregada para Web V2 Modular (estilo 2016.promo).
     Todos los titulares permanecen en estado 'maqueta' hasta verificación en fuente primaria.
     ========================================================================== */
  ahoraMuro: [
    {
      mes: 'Diciembre 2026',
      slug: '2026-12',
      titulares: [
        {
          id: 'muro-2026-12-01',
          titulo: 'Agentes autónomos y privacidad documental en estudios chicos',
          fecha: '22/12/2026',
          etiqueta: 'Ciberseguridad',
          eje: 'IA y tecnología',
          realPct: 82,
          queCambia: 'Los equipos necesitan definir antes de cargar pliegos qué planos, presupuestos y datos de comitentes pueden salir del servidor local. Anonimizar planillas y revisar cláusulas de confidencialidad pasa a ser una rutina semanal de estudio.',
          fuentePrimaria: 'Pendiente de enlace a informe primario de seguridad documental y fecha antes de pasar a real.',
          itemId: 'ahora-01-agentes-privacidad',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-12-02',
          titulo: 'La brecha del render-bait frente al corte constructivo 1:20',
          fecha: '18/12/2026',
          etiqueta: 'Visualización',
          eje: 'Construcción',
          realPct: 76,
          queCambia: 'El render sigue cumpliendo una función valiosa para evaluar espacio y materialidad, siempre que acompañe un detalle verificable. Exigir cortes 1:20 y presupuesto de mantenimiento junto a cada pieza comercial frena promesas inviables en obra.',
          fuentePrimaria: 'Pendiente de documentación comparada de concursos y obras locales antes de pasar a real.',
          itemId: 'ahora-02-render-bait',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-12-03',
          titulo: 'Generadores 3D desde croquis: qué resuelven y dónde fallan en geometría',
          fecha: '15/12/2026',
          etiqueta: 'Herramientas',
          eje: 'IA y tecnología',
          realPct: 38,
          queCambia: 'Las mallas automáticas aceleran pruebas volumétricas tempranas en anteproyecto para conversar con comitentes. Para documentación ejecutiva y cómputos siguen requiriendo reconstrucción paramétrica completa por errores de escala y espesores.',
          fuentePrimaria: 'Pendiente de prueba cronometrada en mesa de estudio y documentación técnica del software antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-12-04',
          titulo: 'Relevamiento de insumos en seco frente a obra húmeda en el AMBA',
          fecha: '11/12/2026',
          etiqueta: 'Costos de obra',
          eje: 'Construcción',
          realPct: 74,
          queCambia: 'Acortar plazos de obra reduce exposición a variaciones de mano de obra y gastos generales fijos. En reformas urbanas de escala media, proyectar desde largos comerciales de perfiles y placas evita recortes costosos en obra.',
          fuentePrimaria: 'Pendiente de cruce con presupuestos fechados de proveedores locales e índice CAC antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-12-05',
          titulo: 'Contratos por hora de dibujo bajo presión por automatización de detalles',
          fecha: '07/12/2026',
          etiqueta: 'Honorarios',
          eje: 'Economía y oficio',
          realPct: 85,
          queCambia: 'Cotizar únicamente por cantidad de láminas o jornadas de CAD expone al estudio a perder margen apenas se automatizan tareas repetitivas. Migrar el presupuesto hacia entregables, coordinación de gremios y decisiones técnicas protege la tarifa.',
          fuentePrimaria: 'Pendiente de datos del relevamiento trimestral Deshonorarios en Buenos Aires antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-12-06',
          titulo: 'Cierres de taller 2026: uso extendido de IA fuera de consigna docente',
          fecha: '03/12/2026',
          etiqueta: 'Formación',
          eje: 'Sociedad y política',
          realPct: 79,
          queCambia: 'Estudiantes de años superiores ya incorporan asistentes de texto e imagen en entregas aunque las cátedras mantengan reglas informales. Explicitar criterios de autoría, fuente y verificación técnica ordena el aprendizaje mejor que prohibiciones genéricas.',
          fuentePrimaria: 'Pendiente de consulta estructurada a docentes y estudiantes del AMBA antes de pasar a real.',
          estado: 'maqueta'
        }
      ]
    },
    {
      mes: 'Noviembre 2026',
      slug: '2026-11',
      titulares: [
        {
          id: 'muro-2026-11-01',
          titulo: 'Planillas BIM y cómputos automáticos comprimidos en minutos',
          fecha: '27/11/2026',
          etiqueta: 'BIM + IA',
          eje: 'IA y tecnología',
          realPct: 88,
          queCambia: 'Las rutinas conectadas a modelos BIM reducen drásticamente el tiempo de extracción de carpinterías, aberturas y planillas de locales. El rol inicial pasa de cargar datos repetitivos a auditar consistencia constructiva del modelo.',
          fuentePrimaria: 'Pendiente de registro cronometrado verificable y documentación técnica de plugins BIM antes de pasar a real.',
          itemId: 'ahora-03-bim-planillas',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-11-02',
          titulo: 'Post render: peso documental de la obra habitada frente a la imagen sintética',
          fecha: '23/11/2026',
          etiqueta: 'Archivo visual',
          eje: 'IA y tecnología',
          realPct: 71,
          queCambia: 'Cuando producir visualizaciones de alto impacto baja a pocos segundos, las imágenes previas a obra pierden capacidad probatoria por sí solas. Registrar obras terminadas, uso cotidiano y desgaste material vuelve a ser central para la credibilidad del estudio.',
          fuentePrimaria: 'Pendiente de entrevistas primarias a fotógrafos de arquitectura y visualizadores antes de pasar a real.',
          itemId: 'ahora-04-post-render-foto',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-11-03',
          titulo: 'Plazos de obra y licencias: peso de las suscripciones de software en estudios chicos',
          fecha: '18/11/2026',
          etiqueta: 'Estructura fija',
          eje: 'Economía y oficio',
          realPct: 81,
          queCambia: 'Sumar licencias CAD, BIM, suite gráfica y suscripciones de IA en dólares representa una porción creciente del gasto fijo mensual. Mapear herramientas realmente usadas cada semana evita pagar asientos ociosos en equipos de dos a cuatro personas.',
          fuentePrimaria: 'Pendiente de relevamiento de listas oficiales de precios y consulta anónima a estudios chicos antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-11-04',
          titulo: 'Autoconstrucción en el AMBA: brecha entre formación proyectual y ciudad existente',
          fecha: '14/11/2026',
          etiqueta: 'Ciudad AMBA',
          eje: 'Sociedad y política',
          realPct: 84,
          queCambia: 'Gran parte del tejido residencial metropolitano se produce por fuera de encargos tradicionales de estudio. Integrar herramientas de diagnóstico patológico, reformas parciales y presupuestos acotados amplía el campo real de intervención profesional.',
          fuentePrimaria: 'Pendiente de verificación de fuentes estadísticas censales y estudios urbanos del AMBA antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-11-05',
          titulo: 'Promesas de diseño automático de plantas en un clic para lotes angostos',
          fecha: '09/11/2026',
          etiqueta: 'Termómetro',
          eje: 'IA y tecnología',
          realPct: 29,
          queCambia: 'Las plataformas automáticas resuelven esquemas de zonificación preliminar sobre grillas regulares. Ante medianeras irregulares, patios de aire y luz, reglamentos locales y bajadas pluviales siguen arrojando plantas impracticables sin criterio técnico.',
          fuentePrimaria: 'Pendiente de test comparativo documentado sobre un lote tipo de 8,66 m antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-11-06',
          titulo: 'Rehabilitación de PH y galpones: lectura previa de humedades y estructura',
          fecha: '04/11/2026',
          etiqueta: 'Reciclaje',
          eje: 'Construcción',
          realPct: 77,
          queCambia: 'Relevar patologías de cubierta, instalaciones antiguas y muros portantes antes de cerrar anteproyecto evita desvíos severos en obra. Cotizar una etapa formal de diagnóstico separa el riesgo constructivo del diseño interior.',
          fuentePrimaria: 'Pendiente de casos verificados con cómputos comparados antes de pasar a real.',
          estado: 'maqueta'
        }
      ]
    },
    {
      mes: 'Octubre 2026',
      slug: '2026-10',
      titulares: [
        {
          id: 'muro-2026-10-01',
          titulo: 'Exportación remota de documentación BIM: techo salarial y rotación inicial',
          fecha: '29/10/2026',
          etiqueta: 'Remoto BIM',
          eje: 'Economía y oficio',
          realPct: 86,
          queCambia: 'Facturar en divisas desde Buenos Aires mejora el ingreso inicial respecto al mercado local, pero estanca el aprendizaje constructivo si el equipo nunca pisa obra. Los estudios que suman coordinación técnica retienen mejor tarifa que los que venden solo modelado.',
          fuentePrimaria: 'Pendiente de entrevistas verificadas a coordinadores BIM y equipos exportadores locales antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-10-02',
          titulo: 'Madera laminada y prefabricación local: logística de taller a obra',
          fecha: '24/10/2026',
          etiqueta: 'Madera',
          eje: 'Construcción',
          realPct: 68,
          queCambia: 'La precisión de mecanizado en taller exige cerrar ingeniería de uniones e instalaciones antes de fundar la platea. Los errores que en obra húmeda se absorben con revoque obligan aquí a proyectar tolerancias milimétricas desde el legajo.',
          fuentePrimaria: 'Pendiente de fichas técnicas de fabricantes locales y visitas a obra documentadas antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-10-03',
          titulo: 'Vivienda de inversión en lotes urbanos: ventilación y expensas de largo plazo',
          fecha: '19/10/2026',
          etiqueta: 'Vivienda',
          eje: 'Sociedad y política',
          realPct: 73,
          queCambia: 'Maximizar superficie vendible a costa de iluminación natural y ventilación cruzada traslada costos permanentes de climatización y mantenimiento al consorcio. Medir desempeño térmico en anteproyecto da argumentos técnicos frente a planillas de desarrolladora.',
          fuentePrimaria: 'Pendiente de relevamiento de casos habitados y planillas de expensas verificables antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-10-04',
          titulo: 'Asistentes de texto en pliegos y memorias: riesgo de especificaciones fantasma',
          fecha: '14/10/2026',
          etiqueta: 'Documentación',
          eje: 'IA y tecnología',
          realPct: 64,
          queCambia: 'Generar pliegos con modelos de lenguaje ahorra tiempo de redacción base, aunque introduce materiales inexistentes en plaza o normas ajenas al país si se copia directo. Cada ítem de pliego exige revisión línea por línea contra catálogo local disponible.',
          fuentePrimaria: 'Pendiente de auditoría de pliegos reales con directores de obra antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-10-05',
          titulo: 'Demos de video arquitectónico sintético: brecha frente a recorridos reales',
          fecha: '08/10/2026',
          etiqueta: 'Termómetro',
          eje: 'IA y tecnología',
          realPct: 33,
          queCambia: 'Los clips generados por IA todavía deforman encuentros constructivos, carpinterías y escalas humanas al mover la cámara. Para comunicar una obra real siguen resultando más claros los planos ordenados y el registro en video propio de obra.',
          fuentePrimaria: 'Pendiente de comparativa técnica documentada con casos verificables antes de pasar a real.',
          estado: 'maqueta'
        },
        {
          id: 'muro-2026-10-06',
          titulo: 'Borde facultad y primer empleo: qué se negocia en la primera entrevista de estudio',
          fecha: '02/10/2026',
          etiqueta: 'Oficio joven',
          eje: 'Economía y oficio',
          realPct: 80,
          queCambia: 'Conocer bandas salariales vigentes, modalidad de facturación y alcance real de tareas reduce acuerdos informales desequilibrados al ingresar al primer estudio. Publicar referencias abiertas ordena expectativas tanto para estudiantes como para titulares.',
          fuentePrimaria: 'Pendiente de cruce con datos del primer relevamiento abierto a estudiantes y estudios sub-35 antes de pasar a real.',
          estado: 'maqueta'
        }
      ]
    }
  ]
};
