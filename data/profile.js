/* =====================================================================
   FORMACIÓN Y HERRAMIENTAS  (página de inicio)
   ---------------------------------------------------------------------
   · Añadir formación: un bloque nuevo en EDUCATION (se muestran en este orden).
     pill: texto de la píldora · current: true = píldora verde "EN CURSO" con LED
   · Añadir herramienta: un bloque nuevo en TOOLS.
     icon: 'contact' | 'hmi' | 'motor' | 'panel' | 'cylinder' | 'code'
   Los textos llevan versión ES y EN: { es: '...', en: '...' }
   ===================================================================== */

window.EDUCATION = [
  {
    title: { es: 'Ingeniería Electrónica – Mención Automatización y Control', en: 'Electronic Engineering – Automation and Control specialisation' },
    institution: 'Universidad Nacional Experimental de las Fuerzas Armadas (UNEFA), Maracay, Venezuela',
    dates: '2017 – 2022',
    pill: { es: 'GRADO', en: 'DEGREE' }
  },
  {
    title: {
      es: 'Certificado de Profesionalidad ELEM0110 – Desarrollo de Proyectos de Sistemas de Automatización Industrial',
      en: 'Professional Certificate ELEM0110 – Development of Industrial Automation System Projects'
    },
    institution: { es: 'Centro de Estudios Delta, Alcalá de Henares', en: 'Centro de Estudios Delta, Alcalá de Henares' },
    dates: { es: 'Fin previsto: feb 2027', en: 'Expected end: Feb 2027' },
    pill: { es: 'EN CURSO', en: 'IN PROGRESS' },
    current: true
  },
  {
    title: { es: 'Curso de Automatización Industrial', en: 'Industrial Automation Course' },
    institution: 'Universidad Politécnica Territorial del estado Aragua (UPTA), La Victoria, Venezuela',
    dates: 'Feb – Sep 2025',
    pill: '216 h'
  },
  {
    title: { es: 'Curso de Automatización Industrial', en: 'Industrial Automation Course' },
    institution: 'Universidad Politécnica Territorial del estado Aragua (UPTA), La Victoria, Venezuela',
    dates: { es: 'Ene – Feb 2025', en: 'Jan – Feb 2025' },
    pill: '32 h'
  },
  {
    title: { es: 'Curso de Electricidad Industrial', en: 'Industrial Electricity Course' },
    institution: 'SIETCA, Maracay, Venezuela',
    dates: { es: 'Nov 2024 – Ene 2025', en: 'Nov 2024 – Jan 2025' },
    pill: '40 h'
  }
];

window.TOOLS = [
  {
    icon: 'contact',
    title: { es: 'PLC Siemens', en: 'Siemens PLCs' },
    subtitle: { es: 'Programación de autómatas', en: 'PLC programming' },
    tags: ['TIA Portal', 'STEP 7', { es: 'KOP', en: 'LAD' }, { es: 'AWL', en: 'STL' }]
  },
  {
    icon: 'hmi',
    title: { es: 'HMI y SCADA', en: 'HMI and SCADA' },
    subtitle: { es: 'Supervisión y operación', en: 'Supervision and operation' },
    tags: ['HMI', 'SCADA', 'WinCC']
  },
  {
    icon: 'motor',
    title: { es: 'Automatismos y control de motores', en: 'Control systems and motor control' },
    subtitle: { es: 'Mando y potencia', en: 'Control and power' },
    tags: [{ es: 'Motores trifásicos', en: 'Three-phase motors' }, { es: 'Circuitos de mando', en: 'Control circuits' }]
  },
  {
    icon: 'panel',
    title: { es: 'Cuadros eléctricos', en: 'Electrical panels' },
    subtitle: { es: 'Montaje y cableado', en: 'Assembly and wiring' },
    tags: [{ es: 'Fuerza', en: 'Power' }, 'Control', { es: 'Esquemas eléctricos', en: 'Electrical schematics' }]
  },
  {
    icon: 'cylinder',
    title: { es: 'Neumática industrial', en: 'Industrial pneumatics' },
    subtitle: { es: 'Actuadores y cilindros', en: 'Actuators and cylinders' },
    tags: [{ es: 'Actuadores', en: 'Actuators' }, { es: 'Cilindros neumáticos', en: 'Pneumatic cylinders' }]
  },
  {
    icon: 'code',
    title: { es: 'Programación', en: 'Programming' },
    subtitle: { es: 'Nivel básico', en: 'Basic level' },
    tags: ['Python', 'C++']
  }
];
