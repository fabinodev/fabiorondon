/* =====================================================================
   DETALLE DEL PROYECTO: Elevador industrial automatizado
   Se carga solo en proyecto.html?id=elevador-industrial
   Formato y tipos de bloque: ver data/projects/clasificacion-cajas.js y README
   ===================================================================== */
window.PROJECT_DETAILS = window.PROJECT_DETAILS || {};
window.PROJECT_DETAILS['elevador-industrial'] = {
  kicker: { es: 'PROYECTO PLC · AUTOMATIZACIÓN INDUSTRIAL', en: 'PLC PROJECT · INDUSTRIAL AUTOMATION' },
  status: { es: 'Validado en simulación', en: 'Validated in simulation' },
  titleTail: { es: 'de cuatro plantas.', en: 'with four floors.' },
  intro: {
    es: 'Un elevador de cuatro plantas (planta baja y tres pisos), controlado por un PLC Siemens S7-300. Guarda las llamadas, frena con suavidad al llegar a cada piso y se protege ante situaciones peligrosas y averías.',
    en: 'A four-floor elevator (ground floor plus three floors), controlled by a Siemens S7-300 PLC. It stores calls, slows down smoothly at each floor and protects itself against dangerous situations and faults.'
  },
  badges: [
    { t: 'SIMATIC S7-300', accent: true },
    { t: 'KOP · AWL', accent: true },
    { t: { es: 'Seguridad y fallos', en: 'Safety and faults' } },
    { t: { es: 'Simulación', en: 'Simulation' } },
    { t: { es: 'Neumática', en: 'Pneumatics' } },
    { t: { es: 'Panel de mando', en: 'Control panel' } }
  ],
  specs: [
    { k: { es: 'AUTÓMATA', en: 'PLC' }, v: 'Siemens\nS7-300' },
    { k: { es: 'PANEL', en: 'PANEL' }, v: { es: '4 botones\n3 pilotos', en: '4 buttons\n3 pilot lights' } },
    { k: { es: 'PUERTA', en: 'DOOR' }, v: { es: 'Pusher\nneumático', en: 'Pneumatic\npusher' } }
  ],
  footerTags: 'S7-300 · KOP · AWL',
  cta: {
    title: { es: '¿Quieres ver la programación o cómo escalarlo?', en: 'Want to see the program or how to scale it?' },
    text: {
      es: 'Si te interesa la lógica de control en KOP y AWL o cómo llevarlo a un edificio real con más plantas y puertas de planta, escríbeme.',
      en: 'If you are interested in the KOP and AWL control logic or how to take it to a real building with more floors and landing doors, get in touch.'
    }
  },
  highlight: { k: { es: 'PLANTAS', en: 'FLOORS' }, v: '0 · 1 · 2 · 3', x: { es: 'AMPLIABLE', en: 'EXPANDABLE' } },

  chapters: [
    {
      id: 'proyecto',
      nav: { es: 'Proyecto', en: 'Project' },
      toc: { es: 'El proyecto', en: 'The project' },
      title: { es: 'Un elevador con un PLC como cerebro', en: 'An elevator with a PLC for a brain' },
      intro: {
        es: 'El elevador está controlado por un [[PLC|Ordenador industrial que lee los botones y sensores y decide qué hacen los motores y actuadores.]] de Siemens, que funciona como el «cerebro» de la máquina: recibe la información de los botones y sensores y decide en cada momento qué debe hacer el elevador.',
        en: 'The elevator is controlled by a Siemens [[PLC|Industrial computer that reads the buttons and sensors and decides what the motors and actuators do.]], which works as the machine\'s "brain": it receives the information from the buttons and sensors and decides at every moment what the elevator must do.'
      },
      blocks: [
        { type: 'cols',
          prose: [
            { es: 'Tiene **cuatro plantas**: la planta cero o planta baja y los pisos 1, 2 y 3, y **una sola puerta**. En la realidad la puerta subiría con la cabina; por limitaciones de la simulación, se queda en el suelo.', en: 'It has **four floors**: the ground floor (floor zero) and floors 1, 2 and 3, and **a single door**. In reality the door would travel with the car; due to simulation limits, it stays on the ground.' },
            { es: 'La puerta está simulada con un [[pusher neumático|Actuador accionado por aire comprimido; aquí representa la apertura y el cierre de la puerta.]] que se activa o se desactiva para representar la apertura y el cierre.', en: 'The door is simulated with a [[pneumatic pusher|Compressed-air actuator; here it represents the door opening and closing.]] that is switched on or off to represent opening and closing.' },
            { es: 'Todo el sistema está **simulado por ordenador**, lo que permite probarlo y provocar averías a propósito sin riesgo para nadie.', en: 'The whole system is **simulated on a computer**, which makes it possible to test it and cause faults on purpose without any risk to anyone.' }
          ],
          panel: { title: { es: 'Qué incluye', en: 'What it includes' }, items: [
            { es: 'Un botón de llamada en cada piso.', en: 'A call button on every floor.' },
            { es: 'Un sensor de llegada y un sensor de frenado por piso.', en: 'An arrival sensor and a slow-down sensor per floor.' },
            { es: 'Puerta automática que solo deja arrancar con ella cerrada.', en: 'Automatic door: the car only moves when it is closed.' },
            { es: 'Panel de mando con 4 botones y 3 pilotos.', en: 'Control panel with 4 buttons and 3 pilot lights.' },
            { es: 'Protección ante emergencias, averías y cortes de corriente.', en: 'Protection against emergencies, faults and power cuts.' }
          ] }
        }
      ],
      next: { es: 'Así responde el elevador cuando alguien lo llama.', en: 'This is how the elevator responds when someone calls it.' }
    },

    {
      id: 'funcionamiento',
      nav: { es: 'Funcionamiento', en: 'Operation' },
      toc: { es: 'Cómo funciona', en: 'How it works' },
      title: { es: 'De la llamada a la puerta cerrada', en: 'From the call to the closed door' },
      intro: { es: 'Cada piso tiene su botón de llamada. Este es el recorrido de cada viaje:', en: 'Every floor has its own call button. This is how each trip goes:' },
      blocks: [
        { type: 'pipe', items: [
          { tag: { es: 'BOTÓN', en: 'BUTTON' }, t: { es: 'Llamada', en: 'Call' }, d: { es: 'Alguien pulsa el botón de un piso y el elevador guarda la petición.', en: 'Someone presses a floor button and the elevator stores the request.' } },
          { tag: 'MOTOR', t: { es: 'Viaje', en: 'Travel' }, d: { es: 'La cabina sube o baja hacia ese piso.', en: 'The car goes up or down towards that floor.' } },
          { tag: { es: 'SENSOR DE FRENADO', en: 'SLOW-DOWN SENSOR' }, t: { es: 'Aproximación', en: 'Approach' }, d: { es: 'Un sensor antes de cada piso avisa de que la cabina se acerca y el elevador reduce la velocidad, como los ascensores reales.', en: 'A sensor before each floor warns that the car is approaching and the elevator slows down, like real lifts do.' } },
          { tag: { es: 'SENSOR DE PISO', en: 'FLOOR SENSOR' }, t: { es: 'Llegada', en: 'Arrival' }, d: { es: 'El sensor del piso detecta que la cabina ha llegado y el elevador se detiene con suavidad.', en: 'The floor sensor detects that the car has arrived and the elevator stops smoothly.' } },
          { tag: 'PUSHER', t: { es: 'Puerta', en: 'Door' }, d: { es: 'La puerta se abre automáticamente y, pasados unos segundos, se vuelve a cerrar.', en: 'The door opens automatically and closes again after a few seconds.' } },
          { tag: { es: 'CONDICIÓN', en: 'CONDITION' }, t: { es: 'Continuar', en: 'Carry on' }, d: { es: 'El elevador solo sigue cuando la puerta está **completamente cerrada**.', en: 'The elevator only carries on when the door is **fully closed**.' } }
        ] }
      ],
      next: { es: 'Desde el panel de mando se pone en marcha, se para y se rearma.', en: 'The control panel is used to start, stop and reset it.' }
    },

    {
      id: 'panel',
      nav: { es: 'Panel', en: 'Panel' },
      toc: { es: 'El panel de control', en: 'The control panel' },
      title: { es: 'El panel de control', en: 'The control panel' },
      intro: { es: 'El elevador tiene un panel con cuatro botones y tres pilotos luminosos.', en: 'The elevator has a panel with four buttons and three pilot lights.' },
      blocks: [
        { type: 'cols',
          prose: [
            { es: '**Marcha:** pone el elevador en funcionamiento.', en: '**Start:** puts the elevator into operation.' },
            { es: '**Paro:** el elevador deja de aceptar llamadas nuevas, pero termina el viaje que está haciendo y se queda en el piso. Así nunca se deja a nadie a medio camino entre dos plantas.', en: '**Stop:** the elevator stops accepting new calls, but finishes the current trip and stays at the floor. That way nobody is ever left halfway between two floors.' },
            { es: '**Parada de emergencia:** detiene el elevador al instante.', en: '**Emergency stop:** stops the elevator instantly.' },
            { es: '**Rearme:** devuelve el sistema a la normalidad después de una emergencia o de un fallo.', en: '**Reset:** returns the system to normal after an emergency or a fault.' }
          ],
          panel: { title: { es: 'Pilotos', en: 'Pilot lights' }, items: [
            { es: 'En marcha', en: 'Running' },
            { es: 'Emergencia', en: 'Emergency' },
            { es: 'Fallo', en: 'Fault' }
          ] }
        }
      ],
      next: { es: 'La parte más importante: qué hace el elevador cuando algo va mal.', en: 'The most important part: what the elevator does when something goes wrong.' }
    },

    {
      id: 'seguridad',
      nav: { es: 'Seguridad', en: 'Safety' },
      toc: { es: 'Seguridad y fallos', en: 'Safety and faults' },
      title: { es: 'Seguridad ante peligros y averías', en: 'Safety against hazards and faults' },
      intro: { es: 'La parte más importante del proyecto es cómo se protege el elevador ante situaciones peligrosas o averías. Primero, las protecciones durante el movimiento:', en: 'The most important part of the project is how the elevator protects itself against dangerous situations or faults. First, the protections while moving:' },
      blocks: [
        { type: 'guard', items: [
          { t: { es: 'Puerta abierta', en: 'Door open' }, d: { es: 'El motor no puede arrancar si la puerta no está completamente cerrada. Si la puerta se abriera durante el movimiento, el elevador se detendría.', en: 'The motor cannot start unless the door is fully closed. If the door opened while moving, the elevator would stop.' } },
          { t: { es: 'Subir y bajar a la vez', en: 'Up and down at once' }, d: { es: 'El programa impide que las órdenes de subir y bajar se den al mismo tiempo. En un elevador real, eso podría dañar el motor y la instalación eléctrica.', en: 'The program prevents the up and down commands from being given at the same time. In a real elevator, that could damage the motor and the electrical installation.' } },
          { t: { es: 'Pasarse de la planta baja', en: 'Overrunning the ground floor' }, d: { es: 'Al llegar a la planta cero, el motor de bajada se corta, aunque haya cualquier otra orden activa.', en: 'On reaching floor zero, the down motor is cut off, whatever other command is active.' } },
          { t: { es: 'Cabina atascada o sensor averiado', en: 'Stuck car or faulty sensor' }, d: { es: 'El elevador cronometra cada trayecto entre pisos. Si el motor funciona y la cabina tarda demasiado en llegar, puede que se haya atascado o que un sensor no «vea» que ha llegado: el sistema para el motor, enciende el piloto de fallo y borra las llamadas pendientes.', en: 'The elevator times every trip between floors. If the motor is running and the car takes too long to arrive, it may be stuck or a sensor may not "see" that it has arrived: the system stops the motor, turns on the fault light and clears pending calls.' } }
        ] },
        { type: 'prose', items: [
          { es: 'Y después, cómo se detiene y cómo vuelve a la normalidad:', en: 'And then, how it stops and how it returns to normal:' }
        ] },
        { type: 'pipe', items: [
          { tag: { es: 'EMERGENCIA', en: 'EMERGENCY' }, t: { es: 'Parada de emergencia', en: 'Emergency stop' }, d: { es: 'Al pulsarla, todo se detiene en el acto y se borran las llamadas. Aunque se suelte el botón, el elevador sigue parado hasta que alguien pulse el rearme.', en: 'When pressed, everything stops at once and calls are cleared. Even if the button is released, the elevator stays stopped until someone presses reset.' } },
          { tag: { es: 'REARME → MARCHA', en: 'RESET → START' }, t: { es: 'Vuelta controlada', en: 'Controlled restart' }, d: { es: 'Tras una emergencia o un fallo, nunca arranca solo: primero rearme, después marcha y luego una llamada nueva. Así una persona comprueba que todo está en orden.', en: 'After an emergency or a fault, it never starts on its own: first reset, then start, then a new call. That way a person checks that everything is in order.' } },
          { tag: { es: 'ARRANQUE', en: 'POWER-UP' }, t: { es: 'Corte de corriente', en: 'Power cut' }, d: { es: 'Si el sistema se apaga y se vuelve a encender, arranca con la memoria limpia, sin llamadas antiguas ni movimientos pendientes, y espera a que se pulse la marcha.', en: 'If the system is switched off and on again, it starts with a clean memory, with no old calls or pending moves, and waits for start to be pressed.' } }
        ] },
        { type: 'prose', items: [
          { es: 'Para comprobar que todo esto funciona, el simulador permite **provocar averías**, por ejemplo hacer que un sensor deje de detectar, y observar cómo reacciona el elevador.', en: 'To check that all this works, the simulator makes it possible to **cause faults**, for example making a sensor stop detecting, and watch how the elevator reacts.' }
        ] }
      ],
      next: { es: 'El mismo programa puede crecer con el edificio.', en: 'The same program can grow with the building.' }
    },

    {
      id: 'ampliacion',
      nav: { es: 'Ampliación', en: 'Expansion' },
      toc: { es: 'Posibilidades de ampliación', en: 'Room to grow' },
      title: { es: 'Pensado para crecer', en: 'Designed to grow' },
      intro: { es: 'El programa está pensado para poder ampliarse.', en: 'The program is designed so it can be expanded.' },
      blocks: [
        { type: 'seq', items: [
          { tag: { es: 'MISMA LÓGICA POR PISO', en: 'SAME LOGIC PER FLOOR' }, t: { es: 'Más plantas', en: 'More floors' },
            d: { es: 'Cada piso se controla con la misma lógica (un botón, un sensor de llegada y un sensor de frenado), así que el mismo diseño puede adaptarse a edificios con más plantas.', en: 'Each floor is controlled with the same logic (a button, an arrival sensor and a slow-down sensor), so the same design can be adapted to buildings with more floors.' } },
          { tag: { es: 'PUERTAS DE PLANTA', en: 'LANDING DOORS' }, t: { es: 'Uso residencial', en: 'Residential use' },
            d: { es: 'En un edificio de viviendas cada planta tiene su propia puerta exterior, además de la de la cabina. Se puede añadir su lógica: que cada una solo se abra con la cabina detenida en ese piso y que el elevador no se mueva mientras alguna esté abierta.', en: 'In a residential building each floor has its own landing door, as well as the car door. Their logic can be added: each one only opens when the car is stopped at that floor, and the elevator does not move while any of them is open.' } }
        ] }
      ]
    }
  ]
};
