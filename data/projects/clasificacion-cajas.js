/* =====================================================================
   DETALLE DEL PROYECTO: Clasificación automática de cajas
   Se carga solo en proyecto.html?id=clasificacion-cajas
   ---------------------------------------------------------------------
   Formato de texto:  **negrita**   *cursiva*   [[término|definición al pasar el ratón]]
   Cada capítulo tiene bloques (ver README): tldr, cols, pipe, route,
   tableProse, table, register, proseCode, chips, seq, guard, prose, gallery, io.
   ===================================================================== */
window.PROJECT_DETAILS = window.PROJECT_DETAILS || {};
window.PROJECT_DETAILS['clasificacion-cajas'] = {
  kicker: { es: 'PROYECTO PLC · AUTOMATIZACIÓN INDUSTRIAL', en: 'PLC PROJECT · INDUSTRIAL AUTOMATION' },
  status: { es: 'Validado en simulación', en: 'Validated in simulation' },
  titleTail: { es: 'por altura.', en: 'by height.' },
  intro: {
    es: 'Una línea de clasificación, etiquetado y paletizado controlada por un S7-300. Tres sensores miden cada caja, un registro de desplazamiento la sigue a lo largo de la cinta y tres pushers neumáticos la envían a su línea.',
    en: 'A sorting, labelling and palletising line controlled by an S7-300. Three sensors measure each box, a shift register tracks it along the conveyor and three pneumatic pushers send it to its line.'
  },
  badges: [
    { t: 'SIMATIC STEP 7', accent: true },
    { t: 'SHRB · FC92', accent: true },
    { t: 'GRAFCET' },
    { t: 'Factory I/O' },
    { t: { es: 'Sensores capacitivos', en: 'Capacitive sensors' } },
    { t: { es: 'Neumática', en: 'Pneumatics' } },
    { t: { es: 'Encoder incremental', en: 'Incremental encoder' } }
  ],
  videoLabel: { es: '● REC · FACTORY I/O + SIEMENS S7', en: '● REC · FACTORY I/O + SIEMENS S7' },
  specs: [
    { k: { es: 'AUTÓMATA', en: 'PLC' }, v: 'S7-300\nCPU 315-2 PN/DP' },
    { k: { es: 'SOFTWARE', en: 'SOFTWARE' }, v: 'SIMATIC Manager\nSTEP 7' },
    { k: { es: 'SIMULACIÓN', en: 'SIMULATION' }, v: { es: 'Factory I/O\nPlanta 3D', en: 'Factory I/O\n3D plant' } }
  ],
  highlight: { k: { es: 'TIPOS DE CAJA', en: 'BOX TYPES' }, v: 'S · M · L', x: { es: 'AMPLIABLE', en: 'EXPANDABLE' } },
  footerTags: 'STEP 7 · SHRB (FC92) · GRAFCET · FACTORY I/O',
  cta: {
    title: { es: '¿Quieres ver la programación o cómo escalarlo?', en: 'Want to see the program or how to scale it?' },
    text: {
      es: 'Si te interesa la lógica de control, la implementación en STEP 7 o cómo llevarlo a una planta real con más tipos de caja y paletizado robotizado, escríbeme.',
      en: 'If you are interested in the control logic, the STEP 7 implementation or how to take it to a real plant with more box types and robotic palletising, get in touch.'
    }
  },

  chapters: [
    {
      id: 'problema',
      nav: { es: 'Problema', en: 'Problem' },
      toc: { es: 'El problema', en: 'The problem' },
      title: { es: 'Todo empieza con un problema de almacén', en: 'It all starts with a warehouse problem' },
      intro: {
        es: 'En las naves industriales y los almacenes (*warehouses*) de paquetería llega un flujo constante de cajas listas para paletizar. Separarlas a mano frena la línea y provoca errores de ruteo. La idea de este proyecto cabe en tres pasos:',
        en: 'Industrial buildings and parcel warehouses receive a constant flow of boxes ready to be palletised. Sorting them by hand slows the line down and causes routing errors. The idea behind this project fits in three steps:'
      },
      blocks: [
        { type: 'tldr', items: [
          { t: { es: 'Medir', en: 'Measure' }, d: { es: 'Tres sensores colocados uno encima de otro detectan hasta dónde llega cada caja: pequeña, mediana o grande.', en: 'Three sensors stacked on top of each other detect how tall each box is: small, medium or large.' } },
          { t: { es: 'Recordar', en: 'Remember' }, d: { es: 'El [[PLC|Ordenador industrial que lee los sensores y decide qué hacen los motores y actuadores.]] guarda ese dato y lo hace avanzar al ritmo de la cinta, así siempre sabe dónde está cada caja.', en: 'The [[PLC|Industrial computer that reads the sensors and decides what the motors and actuators do.]] stores that data and moves it along with the conveyor, so it always knows where each box is.' } },
          { t: { es: 'Desviar', en: 'Divert' }, d: { es: 'Cuando la caja llega a su salida, un empujador neumático la envía a su línea de etiquetado y paletizado.', en: 'When the box reaches its exit, a pneumatic pusher sends it to its labelling and palletising line.' } }
        ] },
        { type: 'cols',
          prose: [
            { es: 'La discriminación se hace **solo por altura**, sin visión artificial: tres [[sensores capacitivos|Sensores que detectan objetos sin tocarlos, incluido el cartón.]] apilados bastan para reconocer tres tamaños.', en: 'Boxes are told apart **by height only**, without machine vision: three stacked [[capacitive sensors|Sensors that detect objects without touching them, cardboard included.]] are enough to recognise three sizes.' },
            { es: 'Se planteó con tres tipos de caja, pero el diseño es **modular**: basta con añadir sensores a la pila, pushers a la línea y palabras al registro para clasificar más tipos, o quitarlos para clasificar menos.', en: 'It was designed for three box types, but the design is **modular**: add sensors to the stack, pushers to the line and words to the register to sort more types, or remove them to sort fewer.' }
          ],
          panel: { title: { es: 'Lo que había que resolver', en: 'What had to be solved' }, items: [
            { es: 'Distinguir el tamaño sin visión artificial.', en: 'Telling sizes apart without machine vision.' },
            { es: 'Mantener cada caja sincronizada con su pusher sobre una cinta en movimiento.', en: 'Keeping each box in sync with its pusher on a moving conveyor.' },
            { es: 'Evitar atascos, caídas y pérdida de producto en cada transferencia.', en: 'Avoiding jams, falls and lost product at every transfer.' },
            { es: 'Cumplir etiquetado y paletizado en orden y sin bloqueos.', en: 'Completing labelling and palletising in order and without deadlocks.' }
          ] }
        }
      ]
    },

    {
      id: 'recorrido',
      nav: { es: 'Recorrido', en: 'Flow' },
      toc: { es: 'De la cinta al palé', en: 'From conveyor to pallet' },
      title: { es: 'De la cinta al palé, en un solo flujo', en: 'From conveyor to pallet, in a single flow' },
      intro: { es: 'Así viaja cada caja por la línea, desde que se mide hasta que sale paletizada.', en: 'This is how each box travels along the line, from the moment it is measured until it leaves on a pallet.' },
      blocks: [
        { type: 'pipe', items: [
          { tag: { es: 'SENSORES', en: 'SENSORS' }, t: { es: 'Sensado', en: 'Sensing' }, d: { es: 'Tres sensores capacitivos apilados leen la altura de cada caja.', en: 'Three stacked capacitive sensors read the height of each box.' } },
          { tag: { es: 'PATRÓN', en: 'PATTERN' }, t: { es: 'Clasificación', en: 'Sorting' }, d: { es: 'Los sensores activos determinan el tipo: S, M o L.', en: 'The active sensors determine the type: S, M or L.' } },
          { tag: 'SHRB · FC92', t: { es: 'Registro', en: 'Register' }, d: { es: 'El bit de la caja avanza con cada pulso del encoder.', en: 'The box bit moves forward with every encoder pulse.' } },
          { tag: { es: 'NEUMÁTICA', en: 'PNEUMATICS' }, t: { es: 'Desvío', en: 'Diversion' }, d: { es: 'El pusher se activa cuando el bit llega a su posición exacta.', en: 'The pusher fires when the bit reaches its exact position.' } },
          { tag: 'GRAFCET', t: { es: 'Etiquetado', en: 'Labelling' }, d: { es: 'Un [[pick & place|Manipulador que toma una pieza y la coloca en otro punto; aquí simula la etiquetadora.]] sobre la cinta de 4 m.', en: 'A [[pick & place|Manipulator that picks up a part and places it somewhere else; here it simulates the labeller.]] over the 4 m conveyor.' } },
          { tag: 'GRAFCET', t: { es: 'Paletizado', en: 'Palletising' }, d: { es: 'Roller conveyor, remover y emitter de palé.', en: 'Roller conveyor, pallet remover and emitter.' } }
        ] },
        { type: 'route', label: { es: 'Cintas que recorre cada caja', en: 'Conveyors each box travels along' }, items: [
          { t: { es: 'Cinta principal', en: 'Main conveyor' }, key: true },
          { t: { es: 'Cinta corta', en: 'Short conveyor' } },
          { t: { es: 'Cinta inclinada', en: 'Inclined conveyor' } },
          { t: { es: 'Cinta 4 m · etiquetado', en: '4 m conveyor · labelling' }, key: true },
          { t: { es: 'Inclinada de salida', en: 'Outlet incline' } },
          { t: { es: 'Roller conveyor del palé', en: 'Pallet roller conveyor' }, key: true }
        ] }
      ],
      next: { es: 'Todo empieza en los sensores: así se convierte una altura en un dato.', en: 'It all starts at the sensors: this is how a height becomes data.' }
    },

    {
      id: 'clasificacion',
      toc: { es: 'Patrón por altura', en: 'Pattern by height' },
      title: { es: 'Cada altura deja su propio patrón', en: 'Each height leaves its own pattern' },
      intro: { es: 'Los tres sensores están montados uno sobre otro. La caja grande los activa todos; la mediana, los dos de abajo; la pequeña, solo el más bajo.', en: 'The three sensors are mounted one above the other. A large box triggers all of them; a medium one, the bottom two; a small one, only the lowest.' },
      blocks: [
        { type: 'tableProse',
          table: {
            head: [{ es: 'Caja', en: 'Box' }, { es: 'Bajo', en: 'Low' }, { es: 'Medio', en: 'Mid' }, { es: 'Alto', en: 'High' }, { es: 'Patrón', en: 'Pattern' }, 'Pusher'],
            rows: [
              { label: { es: 'Pequeña (S)', en: 'Small (S)' }, leds: [1, 0, 0], code: '001', out: 'Pusher 1' },
              { label: { es: 'Mediana (M)', en: 'Medium (M)' }, leds: [1, 1, 0], code: '011', out: 'Pusher 2' },
              { label: { es: 'Grande (L)', en: 'Large (L)' }, leds: [1, 1, 1], code: '111', out: 'Pusher 3' }
            ],
            legend: { es: '● DETECTA   ○ NO DETECTA · PATRÓN LEÍDO DE ALTO A BAJO', en: '● DETECTED   ○ NOT DETECTED · PATTERN READ FROM HIGH TO LOW' }
          },
          prose: [
            { es: 'Ese patrón es lo que alimenta al registro de desplazamiento: cada tamaño se carga en **uno de los tres bloques SHRB**, y cada bloque gobierna a su propio pusher.', en: 'That pattern is what feeds the shift register: each size is loaded into **one of the three SHRB blocks**, and each block drives its own pusher.' },
            { es: 'Como el número de sensores es un parámetro de diseño, la línea puede adaptarse a **más o menos tipos de caja** sin cambiar el principio de funcionamiento.', en: 'Since the number of sensors is a design parameter, the line can be adapted to **more or fewer box types** without changing how it works.' }
          ]
        }
      ],
      next: { es: 'Saber el tamaño no basta: hay que saber también dónde está la caja en cada momento.', en: 'Knowing the size is not enough: you also need to know where the box is at every moment.' }
    },

    {
      id: 'registro',
      nav: { es: 'Lógica', en: 'Logic' },
      toc: { es: 'El bit que viaja', en: 'The travelling bit' },
      title: { es: 'Un bit que viaja con la caja', en: 'A bit that travels with the box' },
      intro: { es: 'El corazón del programa son tres [[registros de desplazamiento SHRB (FC92)|Bloque de STEP 7 que mueve un bit una posición en cada pulso: una memoria que avanza junto con la caja.]] en STEP 7, uno por tamaño de caja.', en: 'The heart of the program is three [[SHRB shift registers (FC92)|STEP 7 block that moves a bit one position on every pulse: a memory that travels along with the box.]] in STEP 7, one per box size.' },
      blocks: [
        { type: 'register', cells: 16, target: 12,
          left: { es: 'CLK · ENCODER DE LA CINTA →', en: 'CLK · CONVEYOR ENCODER →' },
          right: { es: 'OUT · DISPARO DEL PUSHER', en: 'OUT · PUSHER TRIGGER' },
          note: { es: 'La posición del pusher (**bit n**) se calibró con pruebas de simulación y observación.', en: 'The pusher position (**bit n**) was calibrated through simulation tests and observation.' },
          push: { es: 'PUSHER ▸ ACTIVADO', en: 'PUSHER ▸ FIRED' } },
        { type: 'proseCode',
          prose: [
            { es: 'El desplazamiento no se hace por tiempo, sino **por distancia**: el [[encoder|Sensor que da un pulso cada vez que la cinta avanza una distancia fija.]] de la cinta principal da el pulso que mueve los bits. Así la caja sigue sincronizada aunque la cinta cambie de velocidad.', en: 'The shift is not based on time but **on distance**: the main conveyor [[encoder|Sensor that gives a pulse every time the conveyor moves a fixed distance.]] provides the pulse that moves the bits. That way the box stays in sync even if the conveyor changes speed.' },
            { es: 'La parte crítica fue la calibración: el bit tiene que avanzar exactamente igual que la caja. Si no, el [[pusher|Empujador accionado por aire comprimido que desvía la caja a otra cinta.]] actúa antes o después y la caja se pierde.', en: 'The critical part was calibration: the bit has to move exactly like the box. Otherwise the [[pusher|Compressed-air actuator that diverts the box onto another conveyor.]] fires too early or too late and the box is lost.' }
          ],
          code: {
            label: { es: 'Esquema conceptual del bloque SHRB', en: 'Conceptual outline of the SHRB block' },
            text: {
              es: '{c:// Esquema conceptual del bloque}\n{k:SHRB}  {c:(FC92 · STEP 7)}\n  {s:DATA} := bit de clasificación {c:// S / M / L}\n  {s:CLK}  := pulso del encoder    {c:// avance}\n  {s:N}    := longitud del registro {c:// bits}\n  {s:OUT}  := bit calibrado → pusher',
              en: '{c:// Conceptual outline of the block}\n{k:SHRB}  {c:(FC92 · STEP 7)}\n  {s:DATA} := sorting bit         {c:// S / M / L}\n  {s:CLK}  := encoder pulse       {c:// advance}\n  {s:N}    := register length     {c:// bits}\n  {s:OUT}  := calibrated bit → pusher'
            }
          }
        },
        { type: 'chips', groups: [
          { h: { es: 'SENSORES', en: 'SENSORS' }, items: [{ es: '3× capacitivo', en: '3× capacitive' }, { es: 'Encoder de cinta', en: 'Conveyor encoder' }, { es: 'Presencia en cintas', en: 'Presence on conveyors' }] },
          { h: { es: 'ACTUADORES', en: 'ACTUATORS' }, items: [{ es: '3× pusher neumático', en: '3× pneumatic pusher' }, { es: 'Cintas', en: 'Conveyors' }, 'Pick & place', 'Roller conveyor'] },
          { h: { es: 'PROGRAMA PLC', en: 'PLC PROGRAM' }, items: ['3× SHRB (FC92)', { es: 'FCs propios', en: 'Custom FCs' }, '2× GRAFCET'] }
        ] }
      ],
      next: { es: 'Una vez desviada, la caja entra en la parte secuencial del proceso.', en: 'Once diverted, the box enters the sequential part of the process.' }
    },

    {
      id: 'secuencias',
      nav: { es: 'Secuencias', en: 'Sequences' },
      toc: { es: 'Etiquetado y paletizado', en: 'Labelling and palletising' },
      title: { es: 'Etiquetar y paletizar sin perder el ritmo', en: 'Labelling and palletising without losing pace' },
      intro: { es: 'Las etapas que no dependen del registro se resolvieron con dos secuencias [[GRAFCET|Método para programar procesos paso a paso: cada etapa debe cumplirse antes de pasar a la siguiente.]], que garantizan orden, continuidad y ausencia de bloqueos.', en: 'The stages that do not depend on the register were solved with two [[GRAFCET|Method for programming processes step by step: each stage must be completed before moving on to the next.]] sequences, which guarantee order, continuity and no deadlocks.' },
      blocks: [
        { type: 'seq', items: [
          { tag: { es: 'GRAFCET · n ETAPAS', en: 'GRAFCET · n STEPS' }, t: { es: 'Etiquetado', en: 'Labelling' },
            d: { es: 'Gobierna el pick & place de la cinta de 4 m: la caja no se libera hasta que el etiquetado se completa.', en: 'Controls the pick & place on the 4 m conveyor: the box is not released until labelling is complete.' },
            steps: [
              { es: 'Caja detectada en la estación', en: 'Box detected at the station' },
              { es: 'Paro de la cinta', en: 'Conveyor stops' },
              { es: 'Ciclo de etiquetado (pick & place)', en: 'Labelling cycle (pick & place)' },
              { es: 'Liberación de la caja', en: 'Box released' },
              { es: 'Reanudación de la cinta', en: 'Conveyor restarts' }
            ] },
          { tag: 'GRAFCET', t: { es: 'Paletizado y distribución', en: 'Palletising and distribution' },
            d: { es: 'Las cajas bajan por una cinta inclinada hasta el palé. El [[roller conveyor|Transportador de rodillos que mueve el palé.]] lo lleva a la zona de distribución (un *remover* en Factory I/O) y un *emitter* repone un palé nuevo.', en: 'Boxes go down an inclined conveyor onto the pallet. The [[roller conveyor|Roller conveyor that moves the pallet.]] takes it to the distribution area (a *remover* in Factory I/O) and an *emitter* supplies a new pallet.' },
            steps: [
              { es: 'Palé en posición inicial', en: 'Pallet in starting position' },
              { es: 'Descenso de la caja por la cinta inclinada', en: 'Box goes down the inclined conveyor' },
              { es: 'Activación del roller conveyor', en: 'Roller conveyor starts' },
              { es: 'Distribución (remover)', en: 'Distribution (remover)' },
              { es: 'Nuevo palé disponible (emitter)', en: 'New pallet available (emitter)' }
            ] }
        ] },
        { type: 'guard', items: [
          { t: { es: 'Cintas bajo demanda', en: 'On-demand conveyors' }, d: { es: 'Cada cinta de distribución solo se activa si hay cajas encima y se detiene mientras se etiqueta una pieza, evitando estancamientos.', en: 'Each distribution conveyor only runs when there are boxes on it and stops while a part is being labelled, avoiding build-ups.' } },
          { t: { es: 'Control anti-atascos', en: 'Anti-jam control' }, d: { es: 'Si no hay palé en la posición inicial, la cinta inclinada de salida se detiene: se evitan cajas caídas, perdidas o estancadas.', en: 'If there is no pallet in the starting position, the outlet incline stops: no fallen, lost or stuck boxes.' } }
        ] }
      ]
    }
  ]
};
