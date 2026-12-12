/* =====================================================================
   CATEGORÍAS Y PROYECTOS  —  el único archivo que hay que tocar
   ---------------------------------------------------------------------
   · Añadir una categoría: un bloque nuevo en CATEGORIES.
     icon: 'contact' | 'robot' | 'relay' | 'coil' | 'and' | 'ton' | 'grafcet'
   · Añadir un proyecto: copia un bloque de PROJECTS y cambia sus datos.
     - Los textos llevan versión ES y EN:  { es: '...', en: '...' }
     - Los nombres técnicos que no se traducen pueden ir como texto simple.
     - Si un campo falta o está vacío, su sección se oculta sola.
     - Orden: el mismo en que aparecen aquí. Se agrupan de 4 en 4 (2×2).
   · Página de detalle: proyecto.html?id=<id>
     Con  detail: true  se carga además data/projects/<id>.js, donde va el
     contenido largo (capítulos, tablas, secuencias…). Sin ese archivo, la
     página muestra cabecera, vídeo y un espacio reservado para la descripción.
   ===================================================================== */

window.CATEGORIES = [
  { id: 'plc',      icon: 'contact', label: { es: 'PLC',                 en: 'PLC' } },
  { id: 'robotica', icon: 'robot',   label: { es: 'ROBÓTICA',            en: 'ROBOTICS' } },
  { id: 'esquemas', icon: 'relay',   label: { es: 'ESQUEMAS ELÉCTRICOS', en: 'ELECTRICAL SCHEMATICS' } }
];

/* Colores de LED habituales:
   '#16A34A' verde (funcionando) · '#F59E0B' ámbar (en curso) · '#9CA3AF' gris (pendiente) */

window.PROJECTS = [
  {
    id: 'clasificacion-cajas',
    category: 'plc',
    code: 'ST-01',
    led: '#16A34A',
    title: { es: 'Clasificación automática de cajas', en: 'Automatic box sorting' },
    summary: {
      es: 'S7-300 (CPU 315-2 PN/DP) programado en KOP y simulado en Factory I/O.',
      en: 'S7-300 (CPU 315-2 PN/DP) programmed in LAD and simulated in Factory I/O.'
    },
    tags: 'S7-300 · KOP',
    detail: true,                                // tiene página detallada en data/projects/clasificacion-cajas.js
    thumb: '',                                   // imagen de la tarjeta, p. ej. 'assets/img/cajas.jpg'
    thumbPlaceholder: { es: '[VÍDEO · FACTORY I/O]', en: '[VIDEO · FACTORY I/O]' },
    video: 'https://youtu.be/uB2QaSMXvVo',       // 'assets/video/cajas.mp4' o URL de YouTube / Vimeo
    pdf: ''                                      // 'assets/docs/clasificacion-cajas.pdf'
  },

  {
    id: 'elevador-industrial',
    category: 'plc',
    code: 'ST-02',
    led: '#16A34A',
    title: { es: 'Elevador industrial automatizado', en: 'Automated industrial elevator' },
    summary: { es: 'Elevador de cuatro plantas con llamadas, frenado suave y protección ante emergencias y averías.', en: 'Four-floor elevator with stored calls, smooth slow-down and protection against emergencies and faults.' },
    tags: 'S7-300 · KOP · AWL',
    detail: true,
    video: 'https://youtu.be/jWawbR2LFGM',
    thumbPlaceholder: { es: '[MINIATURA]', en: '[THUMBNAIL]' }
  },

  {
    id: 'pid-split-range-tanque',
    category: 'plc',
    code: 'ST-03',
    led: '#16A34A',
    title: { es: 'Control PID split range de nivel en tanque', en: 'Split-range PID level control of a tank' },
    summary: {
      es: 'Un solo PID controla la válvula de entrada y la de salida (split range) para llenar y vaciar un tanque de agua.',
      en: 'A single PID controls both the inlet and outlet valves (split range) to fill and drain a water tank.'
    },
    tags: 'S7-300 · KOP · PID',
    detail: true,
    video: 'https://youtu.be/q58PCvbloN8',
    thumbPlaceholder: { es: '[MINIATURA]', en: '[THUMBNAIL]' }
  },

  {
    id: 'tanque-control-digital',
    category: 'plc',
    code: 'ST-04',
    led: '#16A34A',
    title: { es: 'Llenado y vaciado de tanque por control digital', en: 'Digital fill-and-drain control of a tank' },
    summary: {
      es: 'Un S7-300 llena y vacía un tanque de agua en ciclo automático solo con señales digitales, con seguridad y detección de fallos.',
      en: 'An S7-300 fills and drains a water tank in an automatic cycle using digital signals only, with safety and fault detection.'
    },
    tags: { es: 'S7-300 · CONTROL DIGITAL', en: 'S7-300 · DIGITAL CONTROL' },
    detail: true,
    video: 'https://youtu.be/7drc12LXYXw',
    thumbPlaceholder: { es: '[MINIATURA]', en: '[THUMBNAIL]' }
  },

  {
    id: 'llenadora-botellas',
    category: 'plc',
    code: 'ST-05',
    led: '#F59E0B',
    title: { es: 'Máquina llenadora de botellas', en: 'Bottle filling machine' },
    summary: {
      es: 'Automatización de una llenadora con su documentación técnica.',
      en: 'Automation of a filling machine with its technical documentation.'
    },
    tags: '[PLC] · DOC',
    thumbPlaceholder: { es: '[VÍDEO / ESQUEMA]', en: '[VIDEO / SCHEMATIC]' }
  },

  {
    id: 'fabricacion-resortes',
    category: 'plc',
    code: 'ST-06',
    led: '#16A34A',
    title: { es: 'Fabricación automatizada de resortes', en: 'Automated spring manufacturing' },
    summary: {
      es: 'Proyecto de tesis: proceso manual llevado a S7-1200 con GRAFCET y HMI/SCADA.',
      en: 'Thesis project: a manual process moved to an S7-1200 with GRAFCET and HMI/SCADA.'
    },
    tags: 'S7-1200 · GRAFCET',
    thumbPlaceholder: { es: '[CAPTURA HMI / SCADA]', en: '[HMI / SCADA SCREENSHOT]' }
  }
];
