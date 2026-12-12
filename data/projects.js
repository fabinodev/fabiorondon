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
    status: { es: 'FUNCIONANDO EN SIMULACIÓN', en: 'RUNNING IN SIMULATION' },
    title: { es: 'Clasificación automática de cajas', en: 'Automatic box sorting' },
    summary: {
      es: 'S7-300 (CPU 315-2 PN/DP) programado en KOP y simulado en Factory I/O.',
      en: 'S7-300 (CPU 315-2 PN/DP) programmed in LAD and simulated in Factory I/O.'
    },
    intro: {
      es: 'Sistema de clasificación en Factory I/O controlado por un autómata S7-300 y programado en KOP.',
      en: 'Sorting system in Factory I/O controlled by an S7-300 PLC and programmed in LAD.'
    },
    tags: 'S7-300 · KOP',
    thumb: '',                                   // imagen de la tarjeta, p. ej. 'assets/img/cajas.jpg'
    thumbPlaceholder: { es: '[VÍDEO · FACTORY I/O]', en: '[VIDEO · FACTORY I/O]' },
    video: 'https://youtu.be/uB2QaSMXvVo',       // 'assets/video/cajas.mp4' o URL de YouTube / Vimeo
    videoPoster: '',                             // imagen previa para MP4 (opcional)
    videoLabel: { es: '● REC · FACTORY I/O', en: '● REC · FACTORY I/O' },
    videoPlaceholder: { es: '[VÍDEO DEL PROYECTO · 00:00]', en: '[PROJECT VIDEO · 00:00]' },
    specs: {
      plc:        'S7-300\nCPU 315-2 PN/DP',
      software:   'SIMATIC Manager',
      language:   { es: 'KOP (Ladder)', en: 'LAD (Ladder)' },
      simulation: 'Factory I/O',
      yearRole:   { es: '[Año]\n[Individual]', en: '[Year]\n[Individual]' }
    },
    challenge: {
      es: '[Describe el proceso: qué llega por la cinta, con qué criterio se clasifican las cajas y qué condiciones debía cumplir el sistema.]',
      en: '[Describe the process: what arrives on the conveyor, how the boxes are sorted and which conditions the system had to meet.]'
    },
    solution: {
      es: 'Programé el S7-300 en KOP con SIMATIC Manager y validé el funcionamiento conectándolo a la escena de Factory I/O. [Cómo estructuraste el programa.]',
      en: 'I programmed the S7-300 in LAD with SIMATIC Manager and validated it by connecting it to the Factory I/O scene. [How you structured the program.]'
    },
    keyDecision: {
      es: '[DECISIÓN CLAVE] — Una decisión técnica y por qué la tomaste.',
      en: '[KEY DECISION] — One technical decision and why you made it.'
    },
    gallery: [
      // { src: 'assets/img/cajas-escena.jpg', alt: { es: '...', en: '...' } }
      { src: '', placeholder: { es: '[ESCENA FACTORY I/O]', en: '[FACTORY I/O SCENE]' } },
      { src: '', placeholder: { es: '[RED KOP]', en: '[LAD NETWORK]' } }
    ],
    io: [
      // { addr: 'E 0.0', type: 'DI', desc: { es: '...', en: '...' } }
      { addr: '[E 0.0]', type: 'DI', desc: { es: '[Sensor …]', en: '[Sensor …]' } },
      { addr: '[A 0.0]', type: 'DO', desc: { es: '[Cinta …]',  en: '[Conveyor …]' } }
    ],
    result: {
      es: '[Qué funciona, cómo lo probaste y qué mejorarías.]',
      en: '[What works, how you tested it and what you would improve.]'
    },
    pdf: ''                                      // 'assets/docs/clasificacion-cajas.pdf'
  },

  {
    id: 'elevador-industrial',
    category: 'plc',
    code: 'ST-02',
    led: '#16A34A',
    title: { es: 'Elevador industrial automatizado', en: 'Automated industrial elevator' },
    summary: { es: '[Una línea sobre el proyecto.]', en: '[One line about the project.]' },
    tags: '[TAGS]',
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
    tags: 'PID · SPLIT RANGE',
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
      es: 'Un tanque de agua se llena y se vacía de forma continua, controlado por pulsos digitales.',
      en: 'A water tank fills and drains continuously, controlled by digital pulses.'
    },
    tags: { es: 'CONTROL DIGITAL', en: 'DIGITAL CONTROL' },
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
