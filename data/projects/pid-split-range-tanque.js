/* =====================================================================
   DETALLE DEL PROYECTO: Control PID split range de nivel en tanque
   Se carga solo en proyecto.html?id=pid-split-range-tanque
   Formato y tipos de bloque: ver data/projects/clasificacion-cajas.js y README
   ===================================================================== */
window.PROJECT_DETAILS = window.PROJECT_DETAILS || {};
window.PROJECT_DETAILS['pid-split-range-tanque'] = {
  kicker: { es: 'PROYECTO PLC · CONTROL DE PROCESOS', en: 'PLC PROJECT · PROCESS CONTROL' },
  status: { es: 'Validado en simulación', en: 'Validated in simulation' },
  intro: {
    es: 'El operario fija en el panel un punto de consigna en milímetros y el PLC abre o cierra las válvulas de llenado y de vaciado para mantener el nivel del tanque en ese valor, con un regulador PID y la técnica de split range.',
    en: 'The operator sets a setpoint in millimetres on the panel and the PLC opens or closes the fill and drain valves to hold the tank level at that value, using a PID controller and the split-range technique.'
  },
  badges: [
    { t: 'CONT_C · FB41', accent: true },
    { t: 'SPLIT RANGE', accent: true },
    { t: 'SIMATIC STEP 7' },
    { t: 'KOP' },
    { t: 'SCALE · UNSCALE' },
    { t: 'OB35 · 100 ms' },
    { t: 'Factory I/O' },
    { t: 'PLCSIM' }
  ],
  specs: [
    { k: { es: 'AUTÓMATA', en: 'PLC' }, v: 'S7-300\nCPU 315-2 PN/DP' },
    { k: { es: 'SOFTWARE', en: 'SOFTWARE' }, v: 'SIMATIC Manager\nSTEP 7 · PLCSIM' },
    { k: { es: 'SIMULACIÓN', en: 'SIMULATION' }, v: { es: 'Factory I/O\nSeñales analógicas', en: 'Factory I/O\nAnalogue signals' } }
  ],
  highlight: { k: { es: 'SPLIT RANGE · SALIDA PID', en: 'SPLIT RANGE · PID OUTPUT' }, v: '−100 % ← 0 → +100 %', x: { es: 'VACIADO · LLENADO', en: 'DRAIN · FILL' } },
  footerTags: 'STEP 7 · CONT_C (FB41) · SPLIT RANGE · FACTORY I/O',
  cta: {
    title: { es: '¿Quieres ver la programación o cómo escalarlo?', en: 'Want to see the program or how to scale it?' },
    text: {
      es: 'Si te interesa la regulación PID con CONT_C, el split range o cómo llevarlo a una planta real con varios tanques, otros lazos PID y supervisión HMI/SCADA, escríbeme.',
      en: 'If you are interested in PID control with CONT_C, the split range or how to take it to a real plant with several tanks, other PID loops and HMI/SCADA supervision, get in touch.'
    }
  },

  chapters: [
    {
      id: 'descripcion',
      nav: { es: 'Proyecto', en: 'Project' },
      toc: { es: 'Descripción general', en: 'Overview' },
      title: { es: 'Un nivel que se regula solo', en: 'A level that regulates itself' },
      intro: {
        es: 'Este proyecto controla de forma automática el nivel de un tanque industrial mediante un regulador [[PID|Algoritmo de control que compara el valor deseado con el medido y corrige la salida de forma continua.]] con [[split range|Técnica que reparte una sola salida del regulador entre dos actuadores con funciones opuestas.]]. Funciona en tres pasos:',
        en: 'This project automatically controls the level of an industrial tank with a [[PID|Control algorithm that compares the desired value with the measured one and continuously corrects the output.]] controller using [[split range|Technique that splits a single controller output between two actuators with opposite functions.]]. It works in three steps:'
      },
      blocks: [
        { type: 'tldr', items: [
          { t: { es: 'Medir', en: 'Measure' }, d: { es: 'Un sensor analógico mide el nivel real del tanque (PV) en milímetros.', en: 'An analogue sensor measures the actual tank level (PV) in millimetres.' } },
          { t: { es: 'Comparar', en: 'Compare' }, d: { es: 'El PID compara ese nivel con la consigna (SP) que el operario fija en el panel.', en: 'The PID compares that level with the setpoint (SP) the operator sets on the panel.' } },
          { t: { es: 'Corregir', en: 'Correct' }, d: { es: 'Según el resultado, abre la válvula de llenado o la de vaciado, nunca las dos a la vez.', en: 'Depending on the result, it opens the fill valve or the drain valve, never both at once.' } }
        ] },
        { type: 'cols',
          prose: [
            { es: 'El panel muestra en todo momento el **nivel real (PV)** y la **consigna (SP)** en milímetros. También tiene pulsadores de marcha, paro, emergencia y rearme, un selector de modo manual y pilotos que indican el estado de la máquina.', en: 'The panel always shows the **actual level (PV)** and the **setpoint (SP)** in millimetres. It also has start, stop, emergency and reset push buttons, a manual mode selector and pilot lights showing the machine status.' },
            { es: 'El programa está organizado en **bloques con funciones separadas**: uno para el lazo de regulación y otro para el control general de la máquina. Así el proyecto es fácil de entender, de probar y de reutilizar en otras instalaciones.', en: 'The program is organised into **blocks with separate functions**: one for the control loop and another for general machine control. That makes the project easy to understand, test and reuse in other installations.' }
          ],
          panel: { title: { es: 'Planta en Factory I/O', en: 'Plant in Factory I/O' }, items: [
            { es: 'Sensor de nivel analógico.', en: 'Analogue level sensor.' },
            { es: 'Válvulas proporcionales de llenado y vaciado.', en: 'Proportional fill and drain valves.' },
            { es: 'Potenciómetros, pulsadores y displays.', en: 'Potentiometers, push buttons and displays.' },
            { es: 'Pilotos de señalización.', en: 'Signal pilot lights.' }
          ] }
        }
      ],
      next: { es: 'El corazón del proyecto: un solo regulador para dos válvulas.', en: 'The heart of the project: a single controller for two valves.' }
    },

    {
      id: 'pid',
      nav: { es: 'PID', en: 'PID' },
      toc: { es: 'PID y split range', en: 'PID and split range' },
      title: { es: 'Un solo PID, dos válvulas', en: 'One PID, two valves' },
      intro: {
        es: 'El regulador usa el bloque [[CONT_C (FB41)|Continuous Control: bloque PID nativo de STEP 7.]], nativo de STEP 7. Se ejecuta en una [[interrupción cíclica (OB35)|Bloque que el PLC ejecuta a intervalos fijos, sin depender de lo que tarde el resto del programa.]] cada 100 ms, así el PID calcula siempre a intervalos exactos.',
        en: 'The controller uses the [[CONT_C (FB41)|Continuous Control: STEP 7\'s native PID block.]] block, native to STEP 7. It runs in a [[cyclic interrupt (OB35)|Block the PLC runs at fixed intervals, regardless of how long the rest of the program takes.]] every 100 ms, so the PID always calculates at exact intervals.'
      },
      blocks: [
        { type: 'proseCode',
          prose: [
            { es: 'El PID compara la consigna con el nivel medido y genera **una única salida de -100 a 100 %**. Esa salida controla las dos válvulas:', en: 'The PID compares the setpoint with the measured level and produces **a single output from -100 to 100 %**. That output drives both valves:' },
            { es: '**Salida positiva:** el tanque necesita más líquido. Se abre la válvula de llenado en proporción y la de vaciado se cierra.', en: '**Positive output:** the tank needs more liquid. The fill valve opens proportionally and the drain valve closes.' },
            { es: '**Salida negativa:** sobra líquido. Se abre la válvula de vaciado con el valor en positivo y la de llenado se cierra.', en: '**Negative output:** there is too much liquid. The drain valve opens with the value made positive and the fill valve closes.' },
            { es: 'Las dos válvulas **nunca trabajan a la vez**. Así no se desperdicia líquido y el comportamiento es predecible.', en: 'The two valves **never work at the same time**. No liquid is wasted and the behaviour is predictable.' }
          ],
          code: {
            label: { es: 'Bloque PID real (KOP, Segm. 6)', en: 'Actual PID block (LAD, Network 6)' },
            text: '{c:// Segm. 6: BLOQUE PID}\n{k:FB41} "CONT_C"  {c:DB41}\n  {s:MAN_ON}  := "PID_MAN"            {c:M0.2}\n  {s:P_SEL}   := "TRUE"               {c:M0.1}\n  {s:I_SEL}   := "TRUE"               {c:M0.1}\n  {s:D_SEL}   := "TRUE"               {c:M0.1}\n  {s:CYCLE}   := T#100MS\n  {s:SP_INT}  := "DATOS_TANQUE".SP         \n  {s:PV_IN}   := "DATOS_TANQUE".VARIABLESCA\n  {s:MAN}     := 0.0\n  {s:GAIN}    := 0.8\n  {s:TI}      := T#5S\n  {s:TD}      := T#300MS\n  {s:LMN_HLM} := 100.0\n  {s:LMN_LLM} := "DATOS_TANQUE".LMN_LLM\n  {s:LMN}     => "DATOS_TANQUE".SALIDAPID\n  {s:LMN_P}   => "DATOS_TANQUE".LMN_P\n  {s:LMN_I}   => "DATOS_TANQUE".LMN_I\n  {s:ER}      => "DATOS_TANQUE".ER'
          }
        },
        { type: 'table',
          head: [{ es: 'Señal', en: 'Signal' }, { es: 'Rango del PLC', en: 'PLC range' }, { es: 'Unidad real', en: 'Real unit' }],
          mono: [1, 2],
          rows: [
            [{ es: 'Sensor de nivel', en: 'Level sensor' }, '0–27648', '0–3000 mm'],
            [{ es: 'Potenciómetro de consigna', en: 'Setpoint potentiometer' }, '0–27648', '0–2800 mm'],
            [{ es: 'Válvulas de llenado y vaciado', en: 'Fill and drain valves' }, '0–100 %', '0–27648'],
            [{ es: 'Displays de PV y SP', en: 'PV and SP displays' }, 'mm', { es: 'Valor entero en mm', en: 'Integer value in mm' }]
          ],
          legend: { es: 'ESCALADO CON SCALE (FC105) Y UNSCALE (FC106)', en: 'SCALED WITH SCALE (FC105) AND UNSCALE (FC106)' },
          prose: [
            { es: 'Todas las señales de la planta son **analógicas** y se convierten a unidades reales con los bloques estándar SCALE (FC105) y UNSCALE (FC106).', en: 'All plant signals are **analogue** and are converted to real units with the standard SCALE (FC105) and UNSCALE (FC106) blocks.' },
            { es: 'La ganancia proporcional (**0,8**), el tiempo integral (**5 s**) y el tiempo derivativo (**300 ms**) se ajustaron observando la respuesta del sistema y con cálculos. El objetivo: que el nivel alcance la consigna de forma rápida, sin oscilaciones y sin sobrepasarla en exceso.', en: 'The proportional gain (**0.8**), integral time (**5 s**) and derivative time (**300 ms**) were tuned by watching the system response and with calculations. The goal: for the level to reach the setpoint quickly, without oscillating and without overshooting too much.' }
          ]
        },
        { type: 'chips', groups: [
          { h: { es: 'BLOQUES ESTÁNDAR', en: 'STANDARD BLOCKS' }, items: ['CONT_C (FB41)', 'SCALE (FC105)', 'UNSCALE (FC106)'] },
          { h: { es: 'ORGANIZACIÓN', en: 'ORGANISATION' }, items: [{ es: 'OB1 · ciclo · FC2', en: 'OB1 · cycle · FC2' }, { es: 'OB35 · 100 ms · FC1', en: 'OB35 · 100 ms · FC1' }, { es: 'OB100 · arranque', en: 'OB100 · start-up' }] },
          { h: { es: 'PARÁMETROS PID', en: 'PID PARAMETERS' }, items: ['Kp 0,8', 'Ti 5 s', 'Td 300 ms'] }
        ] }
      ],
      next: { es: 'Regular no basta: la máquina también tiene que saber cuándo puede funcionar.', en: 'Regulating is not enough: the machine also needs to know when it is allowed to run.' }
    },

    {
      id: 'control',
      nav: { es: 'Control', en: 'Control' },
      toc: { es: 'Control general', en: 'General control' },
      title: { es: 'Una sola marca decide si la máquina funciona', en: 'A single flag decides whether the machine runs' },
      intro: {
        es: 'Además del lazo de regulación, un bloque de control general (FC2) decide si la máquina puede funcionar. Todo el programa depende de una sola [[marca|Bit de memoria interna del PLC.]], **MARCHA**: el resto de la lógica mira esa marca y nunca los pulsadores directamente.',
        en: 'Besides the control loop, a general control block (FC2) decides whether the machine can run. The whole program depends on a single [[flag|Internal memory bit of the PLC.]], **MARCHA** (run): the rest of the logic looks at that flag and never at the push buttons directly.'
      },
      blocks: [
        { type: 'cols',
          prose: [
            { es: '**Marcha y paro:** el pulsador de marcha arranca el sistema y el de paro lo detiene. El paro está cableado como contacto normalmente cerrado: si el cable se rompe, la máquina se para.', en: '**Start and stop:** the start button starts the system and the stop button stops it. Stop is wired as a normally closed contact: if the wire breaks, the machine stops.' },
            { es: '**Parada de emergencia memorizada:** al pulsar la seta, todo se detiene. Al soltarla no basta con volver a pulsar marcha: hace falta un rearme consciente con el pulsador RESET. Esto evita que la máquina arranque por accidente.', en: '**Latched emergency stop:** pressing the mushroom button stops everything. Releasing it and pressing start again is not enough: a deliberate reset with the RESET button is required. This prevents the machine from starting by accident.' },
            { es: '**Modo manual:** el operario puede tomar el control y abrir cada válvula por separado con dos potenciómetros, de 0 a 100 %. Mientras tanto el PID queda en espera y, al volver a automático, retoma el control sin saltos bruscos en las válvulas.', en: '**Manual mode:** the operator can take control and open each valve separately with two potentiometers, from 0 to 100 %. Meanwhile the PID waits and, when switching back to automatic, takes over again without sudden jumps in the valves.' },
            { es: '**Arranque seguro:** al reiniciar el PLC, un bloque de arranque (OB100) anula la marcha. La máquina nunca se pone en marcha sola después de un corte o un reinicio. Las emergencias y los fallos, en cambio, se conservan y obligan a rearmar.', en: '**Safe start-up:** when the PLC restarts, a start-up block (OB100) cancels the run flag. The machine never starts on its own after a power cut or a restart. Emergencies and faults, however, are kept and require a reset.' }
          ],
          panel: { title: { es: 'Pilotos de señalización', en: 'Signal pilot lights' }, items: [
            { es: 'Marcha', en: 'Running' },
            { es: 'Emergencia', en: 'Emergency' },
            { es: 'Fallo', en: 'Fault' },
            { es: 'Modo manual', en: 'Manual mode' },
            { es: 'Emergencia y fallos tienen pilotos distintos para saber de un vistazo qué ha ocurrido.', en: 'Emergency and faults have separate lights, so you can tell at a glance what happened.' }
          ] }
        }
      ],
      next: { es: 'Y cuando algo va mal, el sistema lo detecta por sí mismo.', en: 'And when something goes wrong, the system detects it by itself.' }
    },

    {
      id: 'fallos',
      nav: { es: 'Fallos', en: 'Faults' },
      toc: { es: 'Detección de fallos', en: 'Fault detection' },
      title: { es: 'Dos situaciones anómalas vigiladas', en: 'Two abnormal situations monitored' },
      intro: { es: 'Cada fallo se memoriza, detiene la máquina, enciende el piloto de fallo y solo se borra con el pulsador de rearme.', en: 'Each fault is latched, stops the machine, turns on the fault light and is only cleared with the reset button.' },
      blocks: [
        { type: 'seq', items: [
          { tag: '> 2900 mm', t: { es: 'Nivel muy alto y vaciado de seguridad', en: 'Very high level and safety drain' },
            d: { es: 'Vigila siempre, también en modo manual, que es cuando más fácil resulta llenar de más por error. Si solo se cerraran las válvulas, el nivel se quedaría por encima del límite y el fallo no se podría rearmar nunca. Por eso se activa un **vaciado de seguridad**.', en: 'It is always active, also in manual mode, which is when overfilling by mistake is easiest. If the valves were simply closed, the level would stay above the limit and the fault could never be reset. That is why a **safety drain** is triggered.' },
            steps: [
              { es: 'El nivel supera 2900 mm: fallo de nivel alto', en: 'Level exceeds 2900 mm: high-level fault' },
              { es: 'Se cierra la válvula de llenado', en: 'Fill valve closes' },
              { es: 'La de vaciado se abre al 100 %', en: 'Drain valve opens at 100 %' },
              { es: 'Hasta bajar a 2800 mm', en: 'Until the level drops to 2800 mm' },
              { es: 'El operario puede rearmar y volver a arrancar', en: 'The operator can reset and start again' }
            ] },
          { tag: 'WATCHDOG · 300 mm', t: { es: 'Desviación de regulación', en: 'Control deviation' },
            d: { es: 'En modo automático, el sistema comprueba que el PID cumple su objetivo. Si la diferencia entre la consigna y el nivel real supera los 300 mm durante más tiempo del razonable, un temporizador (watchdog) activa el fallo. Detecta problemas que el PID no puede resolver solo:', en: 'In automatic mode, the system checks that the PID is meeting its goal. If the difference between setpoint and actual level exceeds 300 mm for longer than reasonable, a timer (watchdog) triggers the fault. It detects problems the PID cannot solve on its own:' },
            steps: [
              { es: 'Una válvula atascada', en: 'A stuck valve' },
              { es: 'Una fuga', en: 'A leak' },
              { es: 'Un sensor que deja de medir', en: 'A sensor that stops measuring' },
              { es: 'Un caudal insuficiente', en: 'Insufficient flow' }
            ] }
        ] },
        { type: 'guard', items: [
          { t: { es: 'Consigna limitada', en: 'Limited setpoint' }, d: { es: 'Para que el fallo de nivel alto no salte durante el funcionamiento normal, la consigna máxima se limitó a 2800 mm.', en: 'So that the high-level fault does not trip during normal operation, the maximum setpoint was limited to 2800 mm.' } },
          { t: { es: 'Emergencia durante el vaciado', en: 'Emergency during the drain' }, d: { es: 'Si se pulsa una emergencia durante el vaciado de seguridad, este también se detiene.', en: 'If an emergency stop is pressed during the safety drain, the drain stops too.' } }
        ] },
        { type: 'prose', items: [
          { es: '**Pruebas:** los fallos se probaron en la simulación provocándolos a propósito: llenando de más en modo manual, cambiando la consigna de golpe e inyectando fallos en el sensor de nivel desde Factory I/O. En cada prueba se comprobó la reacción del sistema, el estado de los pilotos y el rearme.', en: '**Testing:** the faults were tested in simulation by causing them on purpose: overfilling in manual mode, changing the setpoint suddenly and injecting faults into the level sensor from Factory I/O. Each test checked the system reaction, the state of the pilot lights and the reset.' }
        ] }
      ],
      next: { es: 'Llegar hasta aquí supuso resolver varios retos.', en: 'Getting here meant solving several challenges.' }
    },

    {
      id: 'retos',
      nav: { es: 'Retos', en: 'Challenges' },
      toc: { es: 'Retos y soluciones', en: 'Challenges and solutions' },
      title: { es: 'Retos y soluciones', en: 'Challenges and solutions' },
      intro: { es: 'Los seis problemas principales y cómo se resolvieron.', en: 'The six main problems and how they were solved.' },
      blocks: [
        { type: 'pipe', items: [
          { tag: 'SPLIT RANGE', t: { es: 'Una salida, dos válvulas', en: 'One output, two valves' }, d: { es: 'La salida se separa según su signo y el valor negativo se convierte en positivo para la válvula de vaciado. La válvula que no actúa queda siempre cerrada, incluso cuando la salida pasa justo por cero.', en: 'The output is split by its sign and the negative value is made positive for the drain valve. The idle valve always stays closed, even when the output passes exactly through zero.' } },
          { tag: 'SCALE · UNSCALE', t: { es: 'Escalado analógico', en: 'Analogue scaling' }, d: { es: 'El PLC trabaja con enteros de 0 a 27648, el PID con milímetros y porcentajes, y la planta con tensiones. Cada señal se escala a la entrada y se desescala a la salida, para calcular siempre en valores comprensibles.', en: 'The PLC works with integers from 0 to 27648, the PID with millimetres and percentages, and the plant with voltages. Each signal is scaled at the input and unscaled at the output, so all calculations use meaningful values.' } },
          { tag: { es: 'ESTADOS', en: 'STATES' }, t: { es: 'Manual sin romper el automático', en: 'Manual without breaking automatic' }, d: { es: 'Un selector de estados (automático, manual, paro y vaciado de seguridad): solo el estado activo escribe las salidas. Al pasar a manual el PID queda en espera y se vuelve a automático sin saltos.', en: 'A state selector (automatic, manual, stop and safety drain): only the active state writes the outputs. In manual the PID waits, so switching back to automatic has no jumps.' } },
          { tag: 'MARCHA', t: { es: 'Seguridad por encima de todo', en: 'Safety above all' }, d: { es: 'Emergencia, paro y fallos prevalecen sobre cualquier modo, incluido el manual. Como toda la lógica depende de la marca de marcha, basta con que caiga para que las válvulas se cierren.', en: 'Emergency, stop and faults override any mode, manual included. Since all logic depends on the run flag, it only has to drop for the valves to close.' } },
          { tag: { es: 'VACIADO', en: 'DRAIN' }, t: { es: 'Evitar bloqueos', en: 'Avoiding lock-ups' }, d: { es: 'El fallo de nivel alto podía dejar la máquina bloqueada con el tanque lleno. El vaciado de seguridad la lleva automáticamente a un estado desde el que se puede rearmar.', en: 'The high-level fault could leave the machine locked with a full tank. The safety drain automatically brings it to a state from which it can be reset.' } },
          { tag: 'OB1 · OB35', t: { es: 'Dos velocidades de ejecución', en: 'Two execution rates' }, d: { es: 'El PID corre en una interrupción cada 100 ms y el control general en el ciclo normal. Hubo que organizar qué bloque calcula cada señal para que compartan información sin conflictos.', en: 'The PID runs in a 100 ms interrupt and general control in the normal cycle. It took organising which block computes each signal so they share information without conflicts.' } }
        ] }
      ],
      next: { es: 'La misma estructura sirve para mucho más que un tanque.', en: 'The same structure works for much more than one tank.' }
    },

    {
      id: 'escalabilidad',
      nav: { es: 'Escalabilidad', en: 'Scalability' },
      toc: { es: 'Escalabilidad', en: 'Scalability' },
      title: { es: 'Pensado para crecer y reutilizarse', en: 'Designed to grow and be reused' },
      intro: { es: 'El proyecto está pensado para crecer y reutilizarse.', en: 'The project is designed to grow and be reused.' },
      blocks: [
        { type: 'seq', items: [
          { tag: { es: 'CUALQUIER VARIABLE CONTINUA', en: 'ANY CONTINUOUS VARIABLE' }, t: { es: 'Otros lazos PID', en: 'Other PID loops' },
            d: { es: 'Solo cambian el escalado del sensor, el de los actuadores y los parámetros del PID. Por ejemplo:', en: 'Only the sensor scaling, the actuator scaling and the PID parameters change. For example:' },
            steps: [
              { es: 'Temperatura de un horno (split range de calor y frío)', en: 'Oven temperature (heating/cooling split range)' },
              { es: 'Presión de un depósito', en: 'Vessel pressure' },
              { es: 'Caudal de una tubería', en: 'Pipe flow' },
              { es: 'pH de un proceso químico', en: 'pH of a chemical process' },
              { es: 'Velocidad de un agitador', en: 'Agitator speed' }
            ] },
          { tag: { es: 'INDEPENDIENTE DEL PROCESO', en: 'PROCESS-INDEPENDENT' }, t: { es: 'Control general reutilizable', en: 'Reusable general control' },
            d: { es: 'El bloque de marcha, paro, emergencia, rearme y fallos se puede copiar a cualquier otra máquina cambiando solo las direcciones. Añadir un fallo nuevo son cuatro pasos:', en: 'The start, stop, emergency, reset and fault block can be copied to any other machine by changing only the addresses. Adding a new fault takes four steps:' },
            steps: [
              { es: 'Detectarlo', en: 'Detect it' },
              { es: 'Ponerlo en serie en la marcha', en: 'Put it in series with the run flag' },
              { es: 'Añadirlo al rearme', en: 'Add it to the reset' },
              { es: 'Añadirlo al piloto de fallo', en: 'Add it to the fault light' }
            ] }
        ] },
        { type: 'pipe', items: [
          { tag: 'CONT_C', t: { es: 'Varios tanques', en: 'Several tanks' }, d: { es: 'Cada tanque necesita su propia instancia del bloque CONT_C y su bloque de datos. El control general puede ser común a toda la planta o uno por equipo.', en: 'Each tank needs its own CONT_C instance and data block. General control can be shared by the whole plant or one per unit.' } },
          { tag: { es: 'SEGURIDAD', en: 'SAFETY' }, t: { es: 'Más seguridad', en: 'More safety' }, d: { es: 'En una planta real se añadiría un interruptor de nivel independiente del sensor analógico: el fallo de nivel alto seguiría funcionando aunque el sensor principal se averiara.', en: 'In a real plant an independent level switch would be added: the high-level fault would keep working even if the main analogue sensor failed.' } },
          { tag: 'HMI · SCADA · TIA', t: { es: 'Supervisión y migración', en: 'Supervision and migration' }, d: { es: 'Marcas y variables organizadas y documentadas para conectar una HMI o un SCADA con tendencias, alarmas e historial. También se puede migrar a TIA Portal y a un S7-1200 o S7-1500 con la misma lógica.', en: 'Organised, documented flags and variables to connect an HMI or SCADA with trends, alarms and history. It can also be migrated to TIA Portal and an S7-1200 or S7-1500 with the same logic.' } }
        ] }
      ]
    }
  ]
};
