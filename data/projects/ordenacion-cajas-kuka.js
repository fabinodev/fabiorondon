/* =====================================================================
   DETALLE DEL PROYECTO: Ordenación de cajas en pallets con brazo robótico
   Se carga solo en proyecto.html?id=ordenacion-cajas-kuka
   ---------------------------------------------------------------------
   layout: 'paper'  →  página con formato de informe técnico (js/project.js,
   función paperPage). Secciones numeradas, tablas con título, procedimiento
   numerado, figura con tres vídeos y referencias.

   VÍDEOS: rellena "src" de cada uno de los tres huecos de la Figura 1.
     src: 'https://youtu.be/XXXXXXXX'   (YouTube o Vimeo)
     src: 'assets/video/kuka-1.mp4'     (archivo propio)
   Mientras src esté vacío, el hueco muestra "[Vídeo n · pendiente]".

   Formato de texto:  **negrita**  *cursiva*  `código`  [texto](enlace)
   Bloques de sección: p, table, steps, note
   ===================================================================== */
window.PROJECT_DETAILS = window.PROJECT_DETAILS || {};
window.PROJECT_DETAILS['ordenacion-cajas-kuka'] = {
  layout: 'paper',
  docType: { es: 'INFORME TÉCNICO · ROBÓTICA', en: 'TECHNICAL REPORT · ROBOTICS' },
  status: { es: 'Funciona en simulación', en: 'Working in simulation' },

  /* Ficha bajo el título */
  meta: [
    { k: { es: 'Robot', en: 'Robot' }, v: 'KUKA KR 120 R1800 nano' },
    { k: { es: 'Simulación', en: 'Simulation' }, v: 'RoboDK · Python' },
    { k: { es: 'Movimientos', en: 'Motions' }, v: 'PTP (MoveJ) · LIN (MoveL)' },
    { k: { es: 'Herramienta', en: 'Tool' }, v: { es: 'Ventosa de vacío', en: 'Vacuum gripper' } }
  ],

  abstract: [
    {
      es: 'Continuación del [clasificador de cajas hecho con PLC en Factory I/O](proyecto.html?id=clasificacion-cajas).',
      en: 'A continuation of the [box sorter built with a PLC in Factory I/O](proyecto.html?id=clasificacion-cajas).'
    },
    {
      es: 'Era necesario implementar un agente externo que ordenara y clasificara las cajas en los pallets, ya que estas llegaban desordenadas después del clasificado y etiquetado.',
      en: 'An external agent was needed to arrange and sort the boxes on the pallets, since they arrived out of order after sorting and labelling.'
    }
  ],
  keywords: ['KUKA KR 120 R1800 nano', 'RoboDK', 'Python', 'PTP / LIN', { es: 'Paletizado', en: 'Palletising' }, { es: 'Sistemas de referencia', en: 'Reference frames' }],

  /* Figura 1: tres vídeos, uno al lado del otro */
  figure: {
    caption: { es: 'Vídeos de la simulación.', en: 'Simulation videos.' },
    videos: [
      { src: '', caption: { es: '[Vídeo 1]', en: '[Video 1]' } },
      { src: '', caption: { es: '[Vídeo 2]', en: '[Video 2]' } },
      { src: '', caption: { es: '[Vídeo 3]', en: '[Video 3]' } }
    ]
  },

  sections: [
    {
      id: 'planteamiento',
      title: { es: 'Planteamiento', en: 'Problem statement' },
      blocks: [
        { type: 'p', items: [{
          es: 'Se tienen distintos tipos de caja: pequeña, mediana y grande (S, M y L). Para la simulación se escogió el robot industrial KUKA KR 120 R1800 nano, de 6 ejes, que tiene capacidad de sobra para esta tarea: tiene un alcance máximo de 1803 mm y una carga nominal de 120 kg. Además, se simuló un pallet con las medidas aproximadas del de Factory I/O, 760 × 760 mm, y cajas también de tamaño aproximado al de Factory I/O: [scribd](https://www.scribd.com/document/439200250/0000215751-EN-pdf) [1].',
          en: 'There are different box types: small, medium and large (S, M and L). The industrial robot chosen for the simulation is the 6-axis KUKA KR 120 R1800 nano, which has more than enough capacity for this task: a maximum reach of 1803 mm and a rated payload of 120 kg. A pallet was also simulated with roughly the same dimensions as the Factory I/O one, 760 × 760 mm, and boxes also sized close to the Factory I/O ones: [scribd](https://www.scribd.com/document/439200250/0000215751-EN-pdf) [1].'
        }] },
        { type: 'table',
          caption: { es: 'Datos del robot y de la herramienta.', en: 'Robot and tool data.' },
          head: [{ es: 'Parámetro', en: 'Parameter' }, { es: 'Valor', en: 'Value' }],
          rows: [
            [{ es: 'Robot', en: 'Robot' }, 'KUKA KR 120 R1800 nano'],
            [{ es: 'Ejes', en: 'Axes' }, '6'],
            [{ es: 'Alcance máximo', en: 'Maximum reach' }, '1803 mm'],
            [{ es: 'Carga nominal', en: 'Rated payload' }, '120 kg'],
            [{ es: 'Herramienta', en: 'Tool' }, { es: 'Ventosa (vacío a partir de aire comprimido)', en: 'Suction cup (vacuum from compressed air)' }],
            [{ es: 'Activación de la herramienta', en: 'Tool activation' }, { es: '`DO 1` · `$OUT[1]` en KUKA', en: '`DO 1` · `$OUT[1]` on KUKA' }],
            [{ es: 'Pallet', en: 'Pallet' }, '760 × 760 mm']
          ] },
        { type: 'table',
          caption: { es: 'Tipos de caja: medidas (ancho × largo × alto) y colocación en el pallet.', en: 'Box types: dimensions (width × length × height) and placement on the pallet.' },
          head: [{ es: 'Caja', en: 'Box' }, { es: 'Ancho (mm)', en: 'Width (mm)' }, { es: 'Largo (mm)', en: 'Length (mm)' }, { es: 'Alto (mm)', en: 'Height (mm)' }, { es: 'Por pallet', en: 'Per pallet' }, { es: 'Colocación', en: 'Placement' }],
          num: [1, 2, 3, 4],
          rows: [
            ['S', '250', '340', '250', '4', { es: 'En las esquinas del pallet', en: 'In the pallet corners' }],
            ['M', '360', '600', '400', '2', { es: 'Una al lado de la otra', en: 'Side by side' }],
            ['L', '380', '380', '380', '4', { es: 'Bloque de 2 × 2', en: '2 × 2 block' }]
          ],
          note: { es: 'Medidas aproximadas a las de Factory I/O [1].', en: 'Dimensions close to the Factory I/O ones [1].' } }
      ]
    },

    {
      id: 'fundamentos',
      title: { es: 'Objetivos y fundamentos', en: 'Goals and fundamentals' },
      blocks: [
        { type: 'p', items: [{
          es: 'Esta simulación se implementó como inicio en la programación con Python, para obtener y reforzar conocimientos básicos sobre la trayectoria del robot: los movimientos PTP y LIN en KUKA, que en RoboDK se llaman MoveJ y MoveL. El PTP es un movimiento articular, rápido y con trayectoria curva, que se usa para desplazarse en el aire. El LIN es un movimiento en línea recta, que se usa para acercarse y alejarse de la caja con precisión. También sirvió para entender los sistemas de referencia (el del pallet y el de la herramienta) y, además, fue una actividad bastante entretenida: poder ver cómo funciona un robot y el proyecto cobrar vida en la simulación.',
          en: 'This simulation was my starting point in programming with Python, to gain and reinforce basic knowledge of robot trajectories: the PTP and LIN motions in KUKA, which RoboDK calls MoveJ and MoveL. PTP is a joint motion, fast and with a curved path, used to travel through the air. LIN is a straight-line motion, used to approach and leave the box precisely. It also helped me understand reference frames (the pallet frame and the tool frame) and, on top of that, it was a really enjoyable exercise: seeing how a robot works and watching the project come to life in the simulation.'
        }] },
        { type: 'table',
          caption: { es: 'Tipos de movimiento utilizados.', en: 'Motion types used.' },
          head: ['KUKA', 'RoboDK', { es: 'Trayectoria', en: 'Path' }, { es: 'Uso', en: 'Used for' }],
          mono: [0, 1],
          rows: [
            ['PTP', 'MoveJ', { es: 'Articular, rápida y curva', en: 'Joint, fast and curved' }, { es: 'Desplazarse en el aire', en: 'Travelling through the air' }],
            ['LIN', 'MoveL', { es: 'Línea recta', en: 'Straight line' }, { es: 'Acercarse y alejarse de la caja con precisión', en: 'Approaching and leaving the box precisely' }]
          ] }
      ]
    },

    {
      id: 'desarrollo',
      title: { es: 'Desarrollo de la simulación', en: 'Building the simulation' },
      blocks: [
        { type: 'p', items: [{
          es: 'El primer script de Python crea los modelos de las cajas con las medidas de cada tipo. El segundo hace la simulación: genera las cajas de forma desordenada sobre el pallet (giradas, algo inclinadas o incluso encima de otra caja), simula la cámara o los sensores del robot con otra función, y hace que el robot vaya exactamente a donde está la caja y la coloque ordenada en su posición, según el tipo de caja: en las esquinas del pallet en las S, una al lado de la otra en las M, y formando un bloque de 2 × 2 en las L.',
          en: 'The first Python script creates the box models with the dimensions of each type. The second one runs the simulation: it spawns the boxes out of order on the pallet (rotated, slightly tilted or even on top of another box), simulates the robot\'s camera or sensors with another function, and makes the robot go exactly to where the box is and place it neatly in its position according to the box type: in the pallet corners for S, side by side for M, and as a 2 × 2 block for L.'
        }] },
        { type: 'note',
          label: { es: 'Limitación', en: 'Limitation' },
          text: {
            es: 'Es importante resaltar que este script y el movimiento del robot tendrán que modificarse para implementarse en la vida real, porque esta versión tiene una "trampa": le da al robot la posición exacta de las cajas que se van generando. En la realidad, estas coordenadas saldrían de los sensores o cámaras en planta, y el robot se programaría de acuerdo con eso, en su propio lenguaje (KRL en el caso de KUKA).',
            en: 'It is important to point out that this script and the robot motion will need to be modified to be implemented in real life, because this version has a "cheat": it gives the robot the exact position of the boxes as they are spawned. In reality these coordinates would come from the sensors or cameras on the shop floor, and the robot would be programmed accordingly, in its own language (KRL in KUKA\'s case).'
          } }
      ]
    },

    {
      id: 'procedimiento',
      title: { es: 'Procedimiento', en: 'Procedure' },
      blocks: [
        { type: 'p', items: [{ es: 'El funcionamiento es bastante sencillo:', en: 'The operation is quite simple:' }] },
        { type: 'steps', items: [
          { es: 'Se genera la caja y se guarda su posición.', en: 'The box is spawned and its position is stored.' },
          { es: 'El robot se aproxima a ella (PTP), baja en línea recta (LIN) y activa su herramienta con una salida digital, DO 1 (`$OUT[1]` en KUKA). En este caso la herramienta es una ventosa, que genera vacío a partir de aire comprimido y "absorbe" la caja.', en: 'The robot approaches it (PTP), moves down in a straight line (LIN) and activates its tool with a digital output, DO 1 (`$OUT[1]` on KUKA). Here the tool is a suction cup, which generates vacuum from compressed air and "sucks up" the box.' },
          { es: 'Sube a una altura segura para no chocar con las cajas ya colocadas y va a la posición asignada para esa caja. Por el camino, endereza la caja en el aire.', en: 'It rises to a safe height so it does not hit the boxes already placed and goes to the position assigned to that box. On the way, it straightens the box in the air.' },
          { es: 'Baja y desactiva la herramienta con un DO 0, dejando la caja en su posición.', en: 'It moves down and deactivates the tool with a DO 0, leaving the box in its position.' }
        ] },
        { type: 'p', items: [{
          es: 'Esto se repite 4 veces con las cajas pequeñas, 2 veces con las medianas y 4 veces con las grandes. Al terminar, la simulación muestra un mensaje confirmando que el pallet está ordenado, por ejemplo "Pallet ordenado: 4 cajas en las esquinas".',
          en: 'This is repeated 4 times with the small boxes, 2 times with the medium ones and 4 times with the large ones. When it finishes, the simulation shows a message confirming that the pallet is sorted, for example "Pallet sorted: 4 boxes in the corners".'
        }] }
      ]
    },

    {
      id: 'ajustes',
      title: { es: 'Ajustes durante el desarrollo', en: 'Adjustments during development' },
      blocks: [
        { type: 'p', items: [{
          es: 'Durante el desarrollo hubo que hacer algunas modificaciones. Por ejemplo, cuando una caja caía encima de otra, el robot a veces no llegaba al punto de aproximación inclinado. Se programó para que, en ese caso, pruebe alternativas en lugar de pararse. En las cajas grandes, como son cuadradas, el programa elige el agarre que obliga a girar menos la muñeca del robot.',
          en: 'A few changes were needed during development. For example, when a box landed on top of another one, the robot sometimes could not reach the tilted approach point. It was programmed to try alternatives in that case instead of stopping. For the large boxes, since they are square, the program picks the grip that requires the least rotation of the robot\'s wrist.'
        }] }
      ]
    },

    {
      id: 'conclusiones',
      title: { es: 'Conclusiones', en: 'Conclusions' },
      blocks: [
        { type: 'p', items: [{
          es: 'Actualmente la simulación funciona correctamente y se tienen los movimientos del robot en un entorno ideal. Para una implementación real habría que tener en cuenta otros elementos, como la posición del robot, el entorno, la seguridad de los operarios, la cámara real y la comunicación con el PLC.',
          en: 'The simulation currently works correctly and the robot motions are in place in an ideal environment. A real implementation would have to take other elements into account, such as the robot\'s position, the surroundings, operator safety, the real camera and the communication with the PLC.'
        }] }
      ]
    }
  ],

  references: [
    { text: { es: 'Scribd, documento 0000215751-EN (referencia para las medidas de las cajas).', en: 'Scribd, document 0000215751-EN (reference for the box dimensions).' }, url: 'https://www.scribd.com/document/439200250/0000215751-EN-pdf' }
  ],

  footerTags: 'KUKA KR 120 R1800 NANO · ROBODK · PYTHON',
  cta: {
    title: { es: '¿Quieres saber más?', en: 'Want to know more?' },
    text: {
      es: 'Si te gustaría saber más sobre el funcionamiento o la programación, contáctame.',
      en: 'If you would like to know more about how it works or how it is programmed, get in touch.'
    }
  }
};
