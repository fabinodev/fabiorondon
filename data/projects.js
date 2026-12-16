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
  { id: 'robotica', icon: 'robot',   label: { es: 'ROBÓTICA',            en: 'ROBOTICS' } }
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
    title: { es: 'Sistema automatizado de agitación, calentamiento y llenado en caliente de botellas', en: 'Automated stirring, heating and hot-filling system for bottles' },
    summary: {
      es: 'Preparación por lotes de 100 L de néctar de mango: lo calienta a 85 ± 2 °C en un tanque encamisado con agitación y lo mantiene recirculando para que no se enfríe en la tubería. Después lo envasa en caliente (hot fill), botella a botella, sobre una cinta transportadora, a unas 10 botellas por minuto.',
      en: 'Batch preparation of 100 L of mango nectar: it heats it to 85 ± 2 °C in a jacketed, stirred tank and keeps it recirculating so it does not cool down in the pipework. It is then hot-filled (hot fill), bottle by bottle, on a conveyor belt, at about 10 bottles per minute.'
    },
    note: { es: 'Este proyecto es el proyecto final del curso ELEM0110.', en: 'This project is the final project of the ELEM0110 course.' },
    cta: {
      title: { es: '¿Quieres ver la programación o cómo escalarlo?', en: 'Want to see the program or how to scale it?' },
      text: {
        es: 'Si te interesa la programación del calentamiento a 85 °C, la recirculación y el llenado en caliente botella a botella, o cómo llevarlo a una línea real, escríbeme.',
        en: 'If you are interested in the program for the 85 °C heating, the recirculation and the bottle-by-bottle hot filling, or how to take it to a real line, get in touch.'
      }
    },
    ladder: true,
    body: false,
    tags: 'S7-1200 · KOP · AWL'
  },

  {
    id: 'fabricacion-resortes',
    category: 'plc',
    code: 'ST-06',
    led: '#F59E0B',
    title: { es: 'Fabricación automatizada de resortes', en: 'Automated spring manufacturing' },
    summary: {
      es: 'Máquina automatizada de fabricación de resortes. Unos rodillos introducen la punta del alambre en una pinza de muelle montada en el mandril; luego el mandril gira con un servo, mientras un segundo servo, lo desplaza sobre un carro, de modo que las espiras se forman con un paso uniforme. Al completar el número de vueltas programado, un cilindro neumático corta el alambre, la pinza se abre, un expulsor deja caer el resorte a la caja, un sensor lo detecta y el ciclo se reinicia.',
      en: 'Automated spring-making machine. Rollers feed the tip of the wire into a collet mounted on the mandrel; the mandrel is then rotated by a servo while a second servo moves it along a carriage, so the coils are formed with a uniform pitch. Once the programmed number of turns is reached, a pneumatic cylinder cuts the wire, the collet opens, an ejector drops the spring into the box, a sensor detects it and the cycle restarts.'
    },
    cta: {
      title: { es: '¿Quieres ver la programación o cómo escalarlo?', en: 'Want to see the program or how to scale it?' },
      text: {
        es: 'Si te interesa la sincronización de los dos servos, el ciclo de corte y expulsión o cómo llevarlo a una máquina real, escríbeme.',
        en: 'If you are interested in synchronising the two servos, the cut and eject cycle or how to take it to a real machine, get in touch.'
      }
    },
    ladder: true,
    body: false,
    tags: 'S7-1200 · KOP · AWL',
  },

  /* ---------- ROBÓTICA ---------- */
  {
    id: 'ordenacion-cajas-kuka',
    category: 'robotica',
    code: 'RB-01',
    led: '#16A34A',
    title: { es: 'Ordenación de cajas en pallets con brazo robótico', en: 'Sorting boxes on pallets with a robotic arm' },
    summary: {
      es: 'Continuación del clasificador de cajas hecho con PLC en Factory I/O. Era necesario implementar un agente externo que ordenara y clasificara las cajas en los pallets, ya que estas llegaban desordenadas después del clasificado y etiquetado.',
      en: 'A continuation of the box sorter built with a PLC in Factory I/O. An external agent was needed to arrange and sort the boxes on the pallets, since they arrived out of order after sorting and labelling.'
    },
    tags: 'KUKA KR 120 · RoboDK · Python',
    detail: true,                                // página tipo informe: data/projects/ordenacion-cajas-kuka.js
    thumb: 'assets/img/ordenacion-cajas-kuka.jpg'
  }
];
