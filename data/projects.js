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
      es: 'Línea automatizada para almacenes logísticos. Identifica cajas de tres tamaños, sigue su posición con un encoder y un registro de desplazamiento, y las desvía a su línea, donde se etiquetan y se paletizan mediante secuencias GRAFCET. Escalable a más tipos de caja y más cajas por palet.',
      en: 'Automated line for logistics warehouses. It identifies boxes of three sizes, tracks their position with an encoder and a shift register, and diverts them to their line, where they are labelled and palletised by GRAFCET sequences. Scalable to more box types and more boxes per pallet.'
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
    summary: {
      es: 'Elevador industrial de tres plantas más la planta baja, controlado por un autómata Siemens. El elevador atiende las llamadas de cada planta, frena con suavidad al llegar y abre y cierra la puerta automáticamente. Ampliable a más plantas o adaptarse a uso residencial.',
      en: 'Industrial elevator with three floors plus the ground floor, controlled by a Siemens PLC. It answers calls from every floor, slows down smoothly on arrival and opens and closes the door automatically. Expandable to more floors or adaptable to residential use.'
    },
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
      es: 'Un regulador PID con split range gobierna con una sola salida las válvulas de llenado y de vaciado para mantener el nivel de un tanque. Incluye modo manual con dos potenciómetros, marcha, paro, emergencia con rearme y detección de fallos de nivel alto (con vaciado de seguridad) y de desviación de regulación.',
      en: 'A split-range PID controller drives the fill and drain valves with a single output to hold a tank\'s level. It includes manual mode with two potentiometers, start, stop, emergency stop with reset, and detection of high-level faults (with a safety drain) and control deviation.'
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
      es: 'Control automático del llenado y vaciado de un tanque de agua que usa dos sensores de nivel y funciona en ciclo continuo. Incluye marcha y paro, emergencia con rearme y detección de fallos de llenado y de sensores. Se puede ampliar a varios tanques, a bombas con alternancia y a supervisión con HMI o SCADA.',
      en: 'Automatic fill and drain control of a water tank using two level sensors and running in a continuous cycle. It includes start and stop, emergency stop with reset, and detection of filling and sensor faults. It can be extended to several tanks, pumps with alternation and supervision via HMI or SCADA.'
    },
    tags: 'S7-300 · KOP · AWL',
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
