/* =====================================================================
   DETALLE DEL PROYECTO: Llenado y vaciado de tanque por control digital
   Se carga solo en proyecto.html?id=tanque-control-digital
   Formato y tipos de bloque: ver data/projects/clasificacion-cajas.js y README
   ===================================================================== */
window.PROJECT_DETAILS = window.PROJECT_DETAILS || {};
window.PROJECT_DETAILS['tanque-control-digital'] = {
  kicker: { es: 'PROYECTO PLC · AUTOMATIZACIÓN INDUSTRIAL', en: 'PLC PROJECT · INDUSTRIAL AUTOMATION' },
  status: { es: 'Validado en simulación', en: 'Validated in simulation' },
  intro: {
    es: 'Un PLC Siemens S7-300 automatiza el llenado y vaciado de un tanque de agua usando solo señales digitales. El ciclo funciona solo, protege a las personas y detecta averías.',
    en: 'A Siemens S7-300 PLC automates the filling and draining of a water tank using digital signals only. The cycle runs on its own, protects people and detects faults.'
  },
  badges: [
    { t: 'SIEMENS S7-300', accent: true },
    { t: { es: 'Control digital', en: 'Digital control' }, accent: true },
    { t: 'KOP · AWL' },
    { t: 'Factory I/O' },
    { t: { es: 'Vigilancia por tiempo', en: 'Time monitoring' } },
    { t: { es: 'Seguridad y fallos', en: 'Safety and faults' } }
  ],
  specs: [
    { k: { es: 'AUTÓMATA', en: 'PLC' }, v: 'Siemens\nS7-300' },
    { k: { es: 'SEÑALES', en: 'SIGNALS' }, v: { es: 'Digitales\n2 sensores · 2 válvulas', en: 'Digital\n2 sensors · 2 valves' } },
    { k: { es: 'SIMULACIÓN', en: 'SIMULATION' }, v: { es: 'Factory I/O\nPlanta 3D', en: 'Factory I/O\n3D plant' } }
  ],
  highlight: { k: { es: 'TIEMPO DE VACIADO', en: 'DRAIN TIME' }, v: '25 s', x: { es: 'CICLO AUTOMÁTICO', en: 'AUTOMATIC CYCLE' } },
  footerTags: 'S7-300 · KOP · AWL · FACTORY I/O',
  cta: {
    title: { es: '¿Quieres ver la programación o cómo escalarlo?', en: 'Want to see the program or how to scale it?' },
    text: {
      es: 'Si te interesa la lógica de control en KOP y AWL, la detección de averías o cómo llevarlo a una instalación real con varios tanques, bombas y supervisión HMI/SCADA, escríbeme.',
      en: 'If you are interested in the KOP and AWL control logic, the fault detection or how to take it to a real installation with several tanks, pumps and HMI/SCADA supervision, get in touch.'
    }
  },

  chapters: [
    {
      id: 'descripcion',
      nav: { es: 'Proyecto', en: 'Project' },
      toc: { es: 'Descripción general', en: 'Overview' },
      title: { es: 'Un PLC también para cosas sencillas', en: 'A PLC for simple jobs too' },
      intro: {
        es: 'Este proyecto automatiza el llenado y vaciado de un tanque de agua con un PLC Siemens S7-300. El proceso se simula en Factory I/O, un entorno 3D que reproduce una instalación industrial real.',
        en: 'This project automates the filling and draining of a water tank with a Siemens S7-300 PLC. The process is simulated in Factory I/O, a 3D environment that reproduces a real industrial installation.'
      },
      blocks: [
        { type: 'cols',
          prose: [
            { es: 'Todo el control usa **señales digitales**, es decir, señales de encendido y apagado.', en: 'All control uses **digital signals**, that is, on/off signals.' },
            { es: 'El objetivo es mostrar que un [[PLC|Ordenador industrial que lee sensores y pulsadores y decide qué hacen las válvulas y los pilotos.]], el controlador estándar de la industria, también encaja en **aplicaciones sencillas** como el manejo de agua en edificios, comunidades o viviendas.', en: 'The goal is to show that a [[PLC|Industrial computer that reads sensors and buttons and decides what the valves and lights do.]], the industry-standard controller, also fits **simple applications** such as water handling in buildings, residential communities or homes.' }
          ],
          panel: { title: { es: 'Señales del sistema', en: 'System signals' }, items: [
            { es: 'Sensor de nivel bajo.', en: 'Low level sensor.' },
            { es: 'Sensor de nivel alto.', en: 'High level sensor.' },
            { es: 'Válvula de llenado.', en: 'Fill valve.' },
            { es: 'Válvula de vaciado.', en: 'Drain valve.' },
            { es: 'Pulsadores y pilotos luminosos.', en: 'Push buttons and pilot lights.' }
          ] }
        }
      ],
      next: { es: 'Al pulsar marcha, el ciclo arranca solo.', en: 'Press start and the cycle runs by itself.' }
    },

    {
      id: 'funcionamiento',
      nav: { es: 'Funcionamiento', en: 'Operation' },
      toc: { es: 'Funcionamiento', en: 'How it works' },
      title: { es: 'Un ciclo que se repite solo', en: 'A cycle that repeats itself' },
      intro: { es: 'Al pulsar marcha, el sistema arranca un ciclo automático:', en: 'When start is pressed, the system begins an automatic cycle:' },
      blocks: [
        { type: 'pipe', items: [
          { tag: { es: 'VÁLVULA DE LLENADO', en: 'FILL VALVE' }, t: { es: 'Llenado', en: 'Filling' }, d: { es: 'Se abre la válvula de llenado. El agua pasa primero por el sensor de nivel bajo y sigue subiendo hasta el sensor de nivel alto.', en: 'The fill valve opens. The water first passes the low level sensor and keeps rising up to the high level sensor.' } },
          { tag: '25 s', t: { es: 'Vaciado', en: 'Draining' }, d: { es: 'Al llegar al nivel alto, la válvula de llenado se cierra y se abre la de vaciado, que se mantiene abierta durante un tiempo programado de 25 segundos.', en: 'When the water reaches the high level, the fill valve closes and the drain valve opens, staying open for a programmed time of 25 seconds.' } },
          { tag: { es: 'SIN INTERVENCIÓN', en: 'HANDS-FREE' }, t: { es: 'Repetición', en: 'Repeat' }, d: { es: 'Al terminar el vaciado, el tanque vuelve a llenarse y el ciclo se repite sin que nadie tenga que intervenir.', en: 'When draining ends, the tank fills again and the cycle repeats without anyone having to step in.' } }
        ] },
        { type: 'tableProse',
          table: {
            head: [{ es: 'Situación', en: 'Situation' }, { es: 'Bajo', en: 'Low' }, { es: 'Alto', en: 'High' }, { es: 'Qué hace', en: 'What it does' }],
            rows: [
              { label: { es: 'Tanque vacío', en: 'Empty tank' }, leds: [0, 0], out: { es: 'Llena', en: 'Fills' } },
              { label: { es: 'Tanque a medias', en: 'Half-full tank' }, leds: [1, 0], out: { es: 'Llena', en: 'Fills' } },
              { label: { es: 'Nivel alto', en: 'High level' }, leds: [1, 1], out: { es: 'Vacía 25 s', en: 'Drains 25 s' } },
              { label: { es: 'Alto sin bajo', en: 'High without low' }, leds: [0, 1], out: { es: 'Fallo de sensores', en: 'Sensor fault' } }
            ],
            legend: { es: '● DETECTA AGUA   ○ NO DETECTA', en: '● WATER DETECTED   ○ NOT DETECTED' }
          },
          prose: [
            { es: 'El sistema **sabe en qué situación está** en cada momento. Si se arranca con el tanque vacío, empieza llenando. Si se arranca con el tanque a medias, también.', en: 'The system **knows what situation it is in** at every moment. If it starts with an empty tank, it begins by filling. If it starts with a half-full tank, it does too.' },
            { es: 'Y si un vaciado deja el agua entre los dos sensores, no se queda bloqueado: vuelve a llenar. Las dos válvulas **nunca están abiertas a la vez**, porque el programa lo impide.', en: 'And if a drain leaves the water between the two sensors, it does not get stuck: it fills again. The two valves are **never open at the same time**, because the program prevents it.' }
          ]
        }
      ],
      next: { es: 'Además del proceso, el programa protege a las personas.', en: 'Besides the process, the program protects people.' }
    },

    {
      id: 'seguridad',
      nav: { es: 'Seguridad', en: 'Safety' },
      toc: { es: 'Seguridad', en: 'Safety' },
      title: { es: 'Las funciones de seguridad de una máquina industrial', en: 'The safety functions of an industrial machine' },
      intro: { es: 'El proyecto incluye las funciones de seguridad de una máquina industrial:', en: 'The project includes the safety functions of an industrial machine:' },
      blocks: [
        { type: 'pipe', items: [
          { tag: { es: 'PARO', en: 'STOP' }, t: { es: 'Paro', en: 'Stop' }, d: { es: 'Detiene el proceso y cierra las válvulas en cualquier momento.', en: 'Stops the process and closes the valves at any moment.' } },
          { tag: 'RESET', t: { es: 'Seta de emergencia', en: 'Emergency stop' }, d: { es: 'Todo se detiene al instante y el sistema recuerda que hubo una emergencia. Soltar la seta y pulsar marcha no basta: primero hay que pulsar reset, una acción consciente del operario. Y el reset solo funciona si la seta ya está soltada.', en: 'Everything stops instantly and the system remembers there was an emergency. Releasing the mushroom button and pressing start is not enough: reset must be pressed first, a deliberate operator action. And reset only works once the button is released.' } },
          { tag: { es: 'REINICIO', en: 'RESTART' }, t: { es: 'Arranque tras un corte', en: 'Start-up after a power cut' }, d: { es: 'Si el PLC se reinicia, por ejemplo tras un corte de luz, la máquina no arranca sola: espera a que el operario pulse marcha. Una emergencia o un fallo activos siguen memorizados y piden rearme.', en: 'If the PLC restarts, for example after a power cut, the machine does not start on its own: it waits for the operator to press start. An active emergency or fault stays latched and requires a reset.' } }
        ] }
      ],
      next: { es: 'El PLC no solo controla el proceso: también vigila que funcione bien.', en: 'The PLC does not just control the process: it also checks that it works properly.' }
    },

    {
      id: 'fallos',
      nav: { es: 'Fallos', en: 'Faults' },
      toc: { es: 'Detección de fallos', en: 'Fault detection' },
      title: { es: 'Dos tipos de fallo vigilados', en: 'Two types of fault monitored' },
      intro: { es: 'El PLC no solo controla el proceso, también vigila que funcione bien. Detecta dos tipos de fallo:', en: 'The PLC does not just control the process, it also checks that it works properly. It detects two types of fault:' },
      blocks: [
        { type: 'seq', items: [
          { tag: { es: 'VIGILANCIA POR TIEMPO', en: 'TIME MONITORING' }, t: { es: 'Fallo de llenado', en: 'Filling fault' },
            d: { es: 'El llenado se divide en dos tramos. Cada uno tiene un tiempo máximo medido en pruebas reales, con un margen de seguridad. Si se supera, algo va mal: la válvula no abre, falta agua de entrada o un sensor no detecta. Dividirlo en tramos permite detectar el problema antes y saber en qué parte del recorrido ocurrió.', en: 'Filling is split into two stages. Each has a maximum time measured in real tests, with a safety margin. If it is exceeded, something is wrong: the valve does not open, there is no inlet water or a sensor does not detect. Splitting it into stages detects the problem sooner and shows where along the way it happened.' },
            steps: [
              { es: 'Tramo 1: de vacío hasta el nivel bajo', en: 'Stage 1: from empty to the low level' },
              { es: 'Tramo 2: del nivel bajo hasta el nivel alto', en: 'Stage 2: from the low level to the high level' }
            ] },
          { tag: { es: 'LECTURA IMPOSIBLE', en: 'IMPOSSIBLE READING' }, t: { es: 'Fallo de sensores', en: 'Sensor fault' },
            d: { es: 'Si el sensor alto detecta agua y el bajo no, uno de los dos está averiado, porque el agua no puede estar arriba sin pasar por abajo. Esta comprobación funciona **siempre, aunque la máquina esté parada**.', en: 'If the high sensor detects water and the low one does not, one of them is faulty, because water cannot be at the top without passing the bottom. This check works **always, even when the machine is stopped**.' } }
        ] },
        { type: 'guard', items: [
          { t: { es: 'Ante cualquier fallo', en: 'On any fault' }, d: { es: 'El sistema se detiene, enciende un piloto de alarma y no vuelve a arrancar hasta que se resuelve el problema y se pulsa reset.', en: 'The system stops, turns on an alarm light and does not start again until the problem is solved and reset is pressed.' } },
          { t: { es: 'Probado con averías provocadas', en: 'Tested with induced faults' }, d: { es: 'En la simulación se provocaron averías a propósito, como un sensor que nunca detecta o uno que se queda siempre activado, y se comprobó que el PLC reaccionaba correctamente.', en: 'Faults were caused on purpose in the simulation, such as a sensor that never detects or one stuck on, and the PLC was checked to react correctly.' } }
        ] }
      ],
      next: { es: 'Aunque el proceso es sencillo, aparecieron problemas típicos de proyectos reales.', en: 'Although the process is simple, typical real-project problems came up.' }
    },

    {
      id: 'retos',
      nav: { es: 'Retos', en: 'Challenges' },
      toc: { es: 'Retos del proyecto', en: 'Project challenges' },
      title: { es: 'Retos del proyecto', en: 'Project challenges' },
      intro: { es: 'Aunque el proceso es sencillo, surgieron varios problemas que suelen aparecer en proyectos reales:', en: 'Although the process is simple, several problems came up that often appear in real projects:' },
      blocks: [
        { type: 'pipe', items: [
          { tag: { es: 'ARRANQUE', en: 'START' }, t: { es: 'No llenaba con el tanque vacío', en: 'It would not fill an empty tank' }, d: { es: 'La lógica inicial necesitaba algún sensor activo para empezar. La solución: que el sistema deduzca del propio estado del tanque cuándo debe llenar, sin añadir otro pulsador.', en: 'The initial logic needed some sensor active to start. The fix: let the system work out from the tank state when to fill, without adding another button.' } },
          { tag: { es: 'ESTADOS', en: 'STATES' }, t: { es: 'Estados de espera', en: 'Waiting states' }, d: { es: 'Si el vaciado terminaba con el agua entre los dos sensores, no se cumplía ninguna condición para llenar ni para vaciar. Se resolvió haciendo que el fin del vaciado active el siguiente llenado.', en: 'If draining ended with the water between the two sensors, no condition to fill or drain was met. It was solved by making the end of draining trigger the next fill.' } },
          { tag: { es: 'SALIDAS', en: 'OUTPUTS' }, t: { es: 'Instrucciones que se pisaban', en: 'Conflicting instructions' }, d: { es: 'Una versión antigua del llenado seguía en el programa y anulaba la nueva. Regla aprendida: **cada salida del PLC se controla desde un único punto**.', en: 'An old version of the fill logic was still in the program and overrode the new one. Lesson learned: **each PLC output is controlled from a single place**.' } },
          { tag: { es: 'MEMORIA', en: 'MEMORY' }, t: { es: 'Memoria tras un reinicio', en: 'Memory after a restart' }, d: { es: 'Algunas zonas de memoria conservan su valor al reiniciar el PLC, lo que podría hacer que la máquina arrancara sola. Se añadió una rutina de arranque que lo evita.', en: 'Some memory areas keep their value when the PLC restarts, which could make the machine start on its own. A start-up routine was added to prevent it.' } },
          { tag: { es: 'TIEMPOS', en: 'TIMES' }, t: { es: 'Tiempos de vigilancia', en: 'Monitoring times' }, d: { es: 'El primer tiempo de seguridad era demasiado corto para un llenado desde vacío y daba falsas alarmas. Hubo que medir los tiempos reales y dividir la vigilancia en tramos.', en: 'The first safety time was too short for a fill from empty and gave false alarms. Real times had to be measured and monitoring split into stages.' } }
        ] }
      ],
      next: { es: 'El programa está organizado para crecer sin rehacerlo.', en: 'The program is organised to grow without being rewritten.' }
    },

    {
      id: 'escalabilidad',
      nav: { es: 'Escalabilidad', en: 'Scalability' },
      toc: { es: 'Escalabilidad', en: 'Scalability' },
      title: { es: 'Preparado para crecer', en: 'Ready to grow' },
      intro: { es: 'El programa está organizado para crecer sin rehacerlo:', en: 'The program is organised to grow without being rewritten:' },
      blocks: [
        { type: 'pipe', items: [
          { tag: { es: 'CONTROL COMÚN', en: 'SHARED CONTROL' }, t: { es: 'Varios tanques', en: 'Several tanks' }, d: { es: 'El control general (marcha, paro, emergencia, rearme y fallos) es común, y la lógica de cada tanque se repite con sus propios sensores y válvulas. Un mismo PLC puede gestionar muchos tanques a la vez.', en: 'General control (start, stop, emergency, reset and faults) is shared, and each tank\'s logic is repeated with its own sensors and valves. One PLC can manage many tanks at once.' } },
          { tag: { es: 'MISMA LÓGICA', en: 'SAME LOGIC' }, t: { es: 'Bombas en lugar de válvulas', en: 'Pumps instead of valves' }, d: { es: 'En una instalación real, el llenado o el vaciado suelen hacerlos bombas. La lógica es la misma; solo cambia el elemento que se activa.', en: 'In a real installation, filling or draining is usually done by pumps. The logic is the same; only the element being switched changes.' } },
          { tag: 'HMI · SCADA', t: { es: 'Supervisión', en: 'Supervision' }, d: { es: 'Se puede conectar a una pantalla de operador (HMI) o a un sistema SCADA para ver el estado del tanque, los fallos y el historial desde un panel o un ordenador.', en: 'It can be connected to an operator panel (HMI) or a SCADA system to see the tank status, faults and history from a panel or a computer.' } }
        ] },
        { type: 'seq', items: [
          { tag: { es: 'OPCIONAL', en: 'OPTIONAL' }, t: { es: 'Alternancia de bombas', en: 'Pump alternation' },
            d: { es: 'Si la instalación tiene más de una bomba de llenado o de vaciado, en cada ciclo puede trabajar una bomba distinta. Así se reparte el desgaste, se alarga su vida útil y, si una falla, la otra puede seguir funcionando. No es imprescindible con una sola bomba por función, pero se puede incorporar cuando la instalación lo necesite.', en: 'If the installation has more than one fill or drain pump, a different pump can work on each cycle. That spreads wear, extends their service life and, if one fails, the other can keep running. It is not essential with one pump per function, but it can be added when the installation needs it.' } },
          { tag: { es: 'MÁS PRECISIÓN', en: 'MORE PRECISION' }, t: { es: 'Más sensores o sensores analógicos', en: 'More sensors or analogue sensors' },
            d: { es: 'Se pueden añadir:', en: 'It is possible to add:' },
            steps: [
              { es: 'Niveles intermedios', en: 'Intermediate levels' },
              { es: 'Un sensor de rebose como protección adicional', en: 'An overflow sensor as extra protection' },
              { es: 'Un sensor que mida el nivel de forma continua, para un control más preciso', en: 'A sensor that measures level continuously, for more precise control' }
            ] }
        ] },
        { type: 'prose', items: [
          { es: '**En resumen:** es un proyecto pequeño, pero contiene lo esencial de cualquier automatización industrial: un proceso que funciona solo, seguridad para las personas, detección de averías y una estructura preparada para crecer. Un PLC es una solución robusta y fiable también para aplicaciones domésticas o de pequeña escala, como depósitos de agua, sistemas de riego o bombeo en edificios.', en: '**In short:** it is a small project, but it contains the essentials of any industrial automation: a process that runs by itself, safety for people, fault detection and a structure ready to grow. A PLC is a robust, reliable solution for home or small-scale applications too, such as water tanks, irrigation systems or pumping in buildings.' }
        ] }
      ]
    }
  ]
};
