// Datos organizados a partir del programa y las notas originales.
const DAYS = [
  {
    "id": "lun",
    "label": "Lunes 23",
    "short": "Lun 23",
    "theme": "IA, ética y desarrollo de software"
  },
  {
    "id": "mar",
    "label": "Martes 24",
    "short": "Mar 24",
    "theme": "Motivación y práctica en servidor"
  },
  {
    "id": "mie",
    "label": "Miércoles 25",
    "short": "Mié 25",
    "theme": "Invitados especiales · IA aplicada a la salud"
  },
  {
    "id": "jue",
    "label": "Jueves 26",
    "short": "Jue 26",
    "theme": "Taller intensivo de Machine Learning"
  },
  {
    "id": "vie",
    "label": "Viernes 27",
    "short": "Vie 27",
    "theme": "Clausura del congreso"
  }
];
const ACTIVITIES = [
  {
    "id": "event-01",
    "day": "lun",
    "time": "09:00",
    "type": "conf",
    "title": "De las Palabras a la Inteligencia Artificial: PLN en Español",
    "speaker": "Dr. Victor Giovanni Morales Trujillo",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/victor.jpg",
    "initials": [
      "D",
      "V"
    ],
    "idea": "El lenguaje también puede convertirse en datos para que una computadora encuentre patrones.",
    "learn": [
      "El procesamiento del lenguaje natural permite trabajar con textos y palabras mediante herramientas computacionales.",
      "El español tiene particularidades que conviene considerar al preparar y analizar datos lingüísticos.",
      "La inteligencia artificial puede ayudar a explorar grandes conjuntos de texto, siempre revisando cómo se interpretan los resultados."
    ],
    "tags": [
      "PLN",
      "Lenguaje",
      "Inteligencia artificial"
    ]
  },
  {
    "id": "e1",
    "day": "lun",
    "time": "10:00",
    "type": "conf",
    "title": "Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa",
    "speaker": "Dra. Yenny Villuendas-Rey",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/villuendas.jpg",
    "initials": [
      "D",
      "Y"
    ],
    "idea": "Un algoritmo no es neutral: aprende de los datos que le damos.",
    "learn": [
      "Los sesgos algorítmicos aparecen cuando los datos de entrenamiento no representan a todas las personas por igual.",
      "La transparencia significa poder explicar por qué un sistema tomó una decisión, no solo mostrar el resultado.",
      "Como desarrollador me toca revisar con qué datos se entrenó un modelo antes de confiar en él o ponerlo en producción."
    ],
    "tags": [
      "IA responsable",
      "Sesgos",
      "Inclusión"
    ]
  },
  {
    "id": "e2",
    "day": "lun",
    "time": "11:00",
    "type": "conf",
    "title": "No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás",
    "speaker": "Mtra. Erika Vilches González",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/vilches.jpg",
    "initials": [
      "M",
      "E"
    ],
    "idea": "La IA no reemplaza a quien sabe trabajar con ella.",
    "learn": [
      "Un LLM genera texto o código; un agente además puede usar herramientas y seguir varios pasos para cumplir una tarea.",
      "Lo importante es aprender a delegar lo repetitivo y dedicar mi tiempo a diseñar, revisar y decidir.",
      "Seguir fortaleciendo mis bases de programación para entender y corregir lo que la IA produce."
    ],
    "tags": [
      "LLMs",
      "Agentes",
      "Futuro laboral"
    ]
  },
  {
    "id": "e3",
    "day": "lun",
    "time": "13:00",
    "type": "conf",
    "title": "Hackeando Mentes: La Ingeniería Social y su Impacto en México",
    "speaker": "MGTI Ricardo Luis Ignacio Sánchez",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/ignacio.jpg",
    "initials": [
      "M",
      "R"
    ],
    "idea": "El eslabón más débil de la seguridad casi siempre es la persona.",
    "learn": [
      "La ingeniería social manipula la confianza: phishing por correo, llamadas falsas (vishing) y mensajes que se hacen pasar por instituciones.",
      "Los atacantes usan la urgencia y la autoridad para que actuemos sin pensar.",
      "Buenas prácticas: verificar por otro canal, nunca compartir códigos de acceso y activar la verificación en dos pasos."
    ],
    "tags": [
      "Ciberseguridad",
      "Phishing",
      "Prevención"
    ]
  },
  {
    "id": "e4",
    "day": "lun",
    "time": "14:00",
    "type": "conf",
    "title": "Ask Me Anything: Pregunta lo que quieras a un Ex-Googler y emprendedor en IA Responsable",
    "speaker": "Dr. Héctor Manuel Pérez Urbina",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/perez.jpg",
    "initials": [
      "D",
      "H"
    ],
    "idea": "Hacer buenas preguntas también es una habilidad profesional.",
    "learn": [
      "El formato de preguntas abiertas me dejó ver cómo es trabajar en una empresa tecnológica grande y después emprender.",
      "La IA responsable puede ser una ventaja competitiva, no un obstáculo para innovar.",
      "Me motivó a mejorar mi inglés y a construir un portafolio con proyectos reales."
    ],
    "tags": [
      "Carrera",
      "Emprendimiento",
      "IA responsable"
    ]
  },
  {
    "id": "e5",
    "day": "lun",
    "time": "15:00",
    "type": "conf",
    "title": "IA en entornos de desarrollo reales",
    "speaker": "I.S.C. Irving Jahir Ramírez Flores",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/ramirez.jpg",
    "initials": [
      "I",
      "I"
    ],
    "idea": "La IA acelera el trabajo, pero el criterio lo pone el desarrollador.",
    "learn": [
      "Los asistentes de código ayudan con tareas repetitivas, pruebas y documentación.",
      "Todo código generado se revisa: puede traer errores, fallas de seguridad o malas prácticas.",
      "Funciona mejor integrada al flujo normal del equipo: control de versiones, revisión de código y pruebas."
    ],
    "tags": [
      "Desarrollo",
      "Productividad",
      "Buenas prácticas"
    ]
  },
  {
    "id": "e6",
    "day": "lun",
    "time": "16:00",
    "type": "conf",
    "title": "Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration",
    "speaker": "Mtro. Alexander Agudelo Cardenas",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/agudelo.jpg",
    "initials": [
      "M",
      "A"
    ],
    "idea": "Un robot entiende mejor cuando combina lo que le decimos con lo que le mostramos.",
    "learn": [
      "Una arquitectura multimodal combina varias entradas: lenguaje natural, sensores y visión.",
      "Con el aprendizaje por demostración el robot aprende imitando a una persona, sin programar cada movimiento.",
      "Estas técnicas tienen aplicación en logística, asistencia y robótica de servicio."
    ],
    "tags": [
      "Robótica",
      "Multimodal",
      "Aprendizaje"
    ]
  },
  {
    "id": "event-08",
    "day": "lun",
    "time": "17:00",
    "type": "conf",
    "title": "Análisis de datos para la toma de decisiones estratégicas",
    "speaker": "Dra. Lesly Katherin Herrera Riveros",
    "place": "Conferencia virtual",
    "photo": "img/ponentes/lesly.jpg",
    "initials": [
      "D",
      "L"
    ],
    "idea": "Los datos aportan valor cuando ayudan a tomar decisiones con propósito.",
    "learn": [
      "El análisis de datos permite organizar información para responder preguntas concretas.",
      "Definir qué decisión se quiere tomar ayuda a orientar el análisis.",
      "Los resultados necesitan contexto para que una decisión no dependa solo de números aislados."
    ],
    "tags": [
      "Análisis de datos",
      "Decisiones",
      "Estrategia"
    ]
  },
  {
    "id": "e7",
    "day": "mar",
    "time": "09:30",
    "type": "conf",
    "title": "Qué nadie robe tu sonrisa",
    "speaker": "Francisco Xavier Callejas Ramírez",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/callejas.jpg",
    "initials": [
      "F",
      "X"
    ],
    "idea": "La actitud también se entrena, igual que cualquier habilidad.",
    "learn": [
      "Cuidar la salud emocional es parte de cuidar mi carrera.",
      "Los fracasos y comentarios negativos no definen quién soy ni hasta dónde puedo llegar.",
      "Fue un recordatorio de agradecer, disfrutar el proceso y contagiar buena energía al equipo."
    ],
    "tags": [
      "Motivación",
      "Bienestar",
      "Actitud"
    ]
  },
  {
    "id": "e8",
    "day": "mar",
    "time": "13:00",
    "type": "taller",
    "title": "Error 500: tic, tac, $$",
    "speaker": "Ing. Noé Aguilar Farias",
    "place": "Laboratorio de Cómputo 3",
    "photo": "img/ponentes/noe.jpg",
    "initials": [
      "I",
      "N"
    ],
    "idea": "Cada minuto que un sistema está caído cuesta dinero.",
    "learn": [
      "Un error 500 indica una falla interna del servidor, no del usuario.",
      "Registrar logs, monitorear y manejar bien las excepciones ayuda a encontrar la causa más rápido.",
      "Practicamos en el laboratorio cómo detectar y atender fallas del lado del servidor y su impacto en el negocio."
    ],
    "tags": [
      "Backend",
      "Debugging",
      "Taller práctico"
    ]
  },
  {
    "id": "e9",
    "day": "mie",
    "time": "09:00",
    "type": "conf",
    "title": "Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales",
    "speaker": "Dr. Juan Carlos González Islas",
    "place": "Centro Cultural Xicotepec",
    "photo": "img/ponentes/gonzalez.jpg",
    "initials": [
      "D",
      "J"
    ],
    "idea": "La forma en que caminamos también son datos.",
    "learn": [
      "Con sensores y cámaras se captura el movimiento de una persona al caminar.",
      "La IA identifica patrones que ayudan en el diagnóstico y la rehabilitación.",
      "Los ambientes virtuales hacen que las terapias sean más motivadoras y fáciles de medir."
    ],
    "tags": [
      "IA en salud",
      "Visión",
      "Realidad virtual"
    ]
  },
  {
    "id": "event-12",
    "day": "mie",
    "time": "09:50",
    "type": "conf",
    "title": "Estado Actual de la Inteligencia Artificial",
    "speaker": "Dr. Felix Agustín Castro Espinoza",
    "place": "Centro Cultural Xicotepec",
    "photo": "img/ponentes/felix.jpg",
    "initials": [
      "D",
      "F"
    ],
    "idea": "La inteligencia artificial cambia rápido y exige mantenerse aprendiendo.",
    "learn": [
      "Conocer el estado actual de la IA ayuda a ubicar sus posibilidades y límites.",
      "Antes de elegir una herramienta conviene entender qué problema se quiere resolver.",
      "Actualizar mis conocimientos me permite tomar decisiones más informadas al desarrollar software."
    ],
    "tags": [
      "Inteligencia artificial",
      "Aprendizaje",
      "Tecnología"
    ]
  },
  {
    "id": "event-13",
    "day": "mie",
    "time": "10:40",
    "type": "conf",
    "title": "Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial",
    "speaker": "Ing. Sergio Cruz Molina",
    "place": "Centro Cultural Xicotepec",
    "photo": "img/ponentes/sergio.jpg",
    "initials": [
      "I",
      "S"
    ],
    "idea": "La seguridad también debe evolucionar junto con la inteligencia artificial.",
    "learn": [
      "Proteger sistemas requiere considerar cómo cambian las amenazas y las herramientas disponibles.",
      "La seguridad debe formar parte del diseño y mantenimiento de una solución.",
      "La IA puede ser parte del contexto de seguridad y conviene usarla con criterio."
    ],
    "tags": [
      "Ciberseguridad",
      "Inteligencia artificial",
      "Protección"
    ]
  },
  {
    "id": "event-14",
    "day": "mie",
    "time": "12:00",
    "type": "conf",
    "title": "Machine Learning: aplicaciones en la salud",
    "speaker": "Dra. Abril Valeria Uriarte Arcia",
    "place": "Centro Cultural Xicotepec",
    "photo": "img/ponentes/abril.jpg",
    "initials": [
      "D",
      "A"
    ],
    "idea": "El aprendizaje automático puede apoyar el análisis de problemas relacionados con la salud.",
    "learn": [
      "Las aplicaciones de Machine Learning en salud trabajan con información que debe interpretarse con cuidado.",
      "Un modelo puede apoyar el análisis, pero sus resultados requieren revisión humana y contexto.",
      "La calidad de los datos influye en la utilidad de las conclusiones."
    ],
    "tags": [
      "Machine Learning",
      "Salud",
      "Datos"
    ]
  },
  {
    "id": "event-15",
    "day": "mie",
    "time": "12:50",
    "type": "conf",
    "title": "La transición hacia el diagnóstico Médico Aumentado por IA",
    "speaker": "Dr. Antonio Alarcón Paredes",
    "place": "Centro Cultural Xicotepec",
    "photo": "img/ponentes/antonio.jpg",
    "initials": [
      "D",
      "A"
    ],
    "idea": "La inteligencia artificial puede complementar el diagnóstico médico.",
    "learn": [
      "El diagnóstico aumentado combina herramientas tecnológicas con el conocimiento de profesionales de la salud.",
      "Una predicción debe entenderse como apoyo para evaluar información, no como una respuesta aislada.",
      "En aplicaciones médicas importa considerar la calidad de los datos y el impacto de las decisiones."
    ],
    "tags": [
      "IA en salud",
      "Diagnóstico",
      "Tecnología"
    ]
  },
  {
    "id": "event-16",
    "day": "mie",
    "time": "13:40",
    "type": "conf",
    "title": "Descifrando el sueño: El impacto de la Inteligencia Artificial en la Apnea Obstructiva",
    "speaker": "Dr. Elías Jesús Ventura Molina",
    "place": "Centro Cultural Xicotepec",
    "photo": "img/ponentes/elias.jpg",
    "initials": [
      "D",
      "E"
    ],
    "idea": "La IA puede ayudar a estudiar fenómenos del sueño y sus efectos en la salud.",
    "learn": [
      "La apnea obstructiva es el tema central de una aplicación de IA relacionada con el sueño.",
      "El análisis de información puede ayudar a identificar patrones que merecen atención.",
      "En salud, las herramientas tecnológicas deben complementar la valoración profesional."
    ],
    "tags": [
      "Sueño",
      "IA en salud",
      "Análisis"
    ]
  },
  {
    "id": "e10",
    "day": "jue",
    "time": "08:00",
    "type": "taller",
    "title": "De los Datos a la Predicción: Construcción de Modelos de Machine Learning con Scikit-Learn. I",
    "speaker": "DCC Gerardo Acevedo Sánchez, DCC Rodolfo Salgado Rivera, Dr. Cornelio Yáñez Márquez",
    "place": "Laboratorio de cómputo 2 - TI",
    "photo": null,
    "initials": [
      "GA",
      "RS",
      "CY"
    ],
    "idea": "Un modelo es tan bueno como los datos con los que se entrena.",
    "learn": [
      "Seguimos el flujo completo: cargar datos, limpiarlos, separarlos en entrenamiento y prueba, entrenar y evaluar.",
      "Usamos funciones de Scikit-Learn como train_test_split, fit y predict.",
      "Entendí la diferencia entre clasificación (predecir una categoría) y regresión (predecir un número)."
    ],
    "tags": [
      "Python",
      "Scikit-Learn",
      "Machine Learning"
    ]
  },
  {
    "id": "e11",
    "day": "jue",
    "time": "11:00",
    "type": "taller",
    "title": "De los Datos a la Predicción: Construcción de Modelos de Machine Learning con Scikit-Learn. II",
    "speaker": "D.C.C. Gerardo Acevedo Sánchez, D.C.C. Rodolfo Salgado Rivera y Dr. Cornelio Yáñez Márquez",
    "place": "Laboratorio de cómputo 2 - TI",
    "photo": null,
    "initials": [
      "GA",
      "RS",
      "CY"
    ],
    "idea": "Evaluar un modelo es tan importante como entrenarlo.",
    "learn": [
      "Comparamos varios algoritmos para el mismo problema y vimos que no siempre gana el más complejo.",
      "Métricas como la exactitud y la matriz de confusión muestran en qué se equivoca el modelo.",
      "El sobreajuste ocurre cuando el modelo memoriza los datos; la validación cruzada ayuda a detectarlo."
    ],
    "tags": [
      "Evaluación",
      "Métricas",
      "Práctica"
    ]
  },
  {
    "id": "e12",
    "day": "vie",
    "time": "09:00",
    "type": "conf",
    "title": "El Frenón",
    "speaker": "Atleta Duilio Jared Carrillo González",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/duilio.jpg",
    "initials": [
      "A",
      "D"
    ],
    "idea": "Saber frenar también es parte de avanzar.",
    "learn": [
      "La disciplina de un atleta de alto rendimiento se puede aplicar al estudio y al trabajo.",
      "La constancia diaria pesa más que la motivación de un solo día.",
      "Descansar y saber cuándo detenerse también forma parte de llegar a la meta."
    ],
    "tags": [
      "Disciplina",
      "Deporte",
      "Constancia"
    ]
  },
  {
    "id": "event-20",
    "day": "vie",
    "time": "10:30",
    "type": "conf",
    "title": "IA- ¿tú sabes?",
    "speaker": "L.S.C.A. Raúl Eduardo Gonzalez Argote",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/raul.jpg",
    "initials": [
      "L",
      "R"
    ],
    "idea": "Entender la inteligencia artificial empieza por hacer preguntas y revisar sus respuestas.",
    "learn": [
      "La IA puede ser útil para explorar ideas, pero es importante evaluar lo que produce.",
      "Formular preguntas claras ayuda a obtener respuestas más pertinentes.",
      "Mantener una actitud crítica permite usar estas herramientas de manera responsable."
    ],
    "tags": [
      "Inteligencia artificial",
      "Pensamiento crítico",
      "Aprendizaje"
    ]
  },
  {
    "id": "event-21",
    "day": "vie",
    "time": "11:10",
    "type": "conf",
    "title": "Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA",
    "speaker": "Ing. Fernando Alberto Aguilar Cano",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/fernando.jpg",
    "initials": [
      "I",
      "F"
    ],
    "idea": "Los copilotos pueden apoyar el aprendizaje si el estudiante sigue pensando y practicando.",
    "learn": [
      "La IA puede acompañar tareas de código y aprendizaje, pero no sustituye la comprensión de los conceptos.",
      "Revisar y explicar el código ayuda a aprender de las sugerencias recibidas.",
      "El futuro de la educación también depende de cómo docentes y estudiantes integren estas herramientas."
    ],
    "tags": [
      "Educación",
      "Copilotos",
      "Programación"
    ]
  },
  {
    "id": "event-22",
    "day": "vie",
    "time": "12:45",
    "type": "conf",
    "title": "¿De qué escuela vienes?",
    "speaker": "I.T.I.C Rodolfo J. Cuevas Cabrera",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/rodolfo.jpg",
    "initials": [
      "I",
      "R"
    ],
    "idea": "Mi escuela es parte de mi camino, pero no determina todo lo que puedo aprender.",
    "learn": [
      "Las experiencias educativas pueden ser distintas y aun así abrir oportunidades para crecer.",
      "Reconocer lo que ya aprendí me ayuda a identificar qué quiero fortalecer.",
      "La curiosidad y la constancia también forman parte de mi preparación profesional."
    ],
    "tags": [
      "Educación",
      "Trayectoria",
      "Motivación"
    ]
  },
  {
    "id": "event-23",
    "day": "vie",
    "time": "13:30",
    "type": "conf",
    "title": "Del Código al Dato: Construyendo la Tecnología del Futuro",
    "speaker": "Ing. Uriel Arturo Leal Romero",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/uriel.jpg",
    "initials": [
      "I",
      "U"
    ],
    "idea": "El código cobra más sentido cuando permite trabajar con datos y resolver problemas.",
    "learn": [
      "Combinar programación y datos amplía las posibilidades de crear soluciones tecnológicas.",
      "Conviene pensar en el propósito de los datos desde el diseño de una aplicación.",
      "Seguir aprendiendo distintas herramientas me prepara para los cambios de la tecnología."
    ],
    "tags": [
      "Desarrollo de software",
      "Datos",
      "Tecnología"
    ]
  },
  {
    "id": "event-24",
    "day": "vie",
    "time": "14:15",
    "type": "conf",
    "title": "Más Allá del Producto: Personas, Procesos e Innovación",
    "speaker": "I.T.I.C. Edith Calva Pacheco",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/edith.jpg",
    "initials": [
      "I",
      "E"
    ],
    "idea": "Un producto innovador necesita personas y procesos que lo hagan posible.",
    "learn": [
      "La innovación incluye la forma en que las personas colaboran y organizan su trabajo.",
      "Los procesos ayudan a convertir ideas en resultados que puedan sostenerse.",
      "Al desarrollar software también debo considerar a quienes lo construyen y lo utilizan."
    ],
    "tags": [
      "Innovación",
      "Personas",
      "Procesos"
    ]
  },
  {
    "id": "event-25",
    "day": "vie",
    "time": "15:00",
    "type": "conf",
    "title": "Ecosistemas Digitales",
    "speaker": "M.B.A. Perla Salcedo Sánchez",
    "place": "Cancha techada de la UTXJ",
    "photo": "img/ponentes/perla.jpg",
    "initials": [
      "M",
      "P"
    ],
    "idea": "Los ecosistemas digitales conectan herramientas, servicios y personas.",
    "learn": [
      "Una solución digital suele formar parte de un conjunto más amplio de plataformas y servicios.",
      "Las conexiones entre sistemas pueden crear nuevas formas de colaboración y uso.",
      "Al diseñar tecnología conviene pensar cómo interactuará con su entorno digital."
    ],
    "tags": [
      "Ecosistemas digitales",
      "Tecnología",
      "Innovación"
    ]
  }
];
const INTERESTS = [
  [
    "Machine Learning con Python y Scikit-Learn",
    95
  ],
  [
    "IA responsable y sesgos algorítmicos",
    85
  ],
  [
    "Ciberseguridad e ingeniería social",
    80
  ],
  [
    "Agentes y LLMs en el desarrollo de software",
    78
  ],
  [
    "IA aplicada a la salud",
    65
  ]
];
const CONCLUSIONS = ["El Congreso NEXT 2026 me dejó claro que la inteligencia artificial ya no es un tema aislado de la carrera: está en la salud, en la seguridad informática, en la educación, en la robótica y en la forma en que escribimos código todos los días. Pasé de verla como \"una herramienta que responde preguntas\" a entenderla como algo que hay que saber diseñar, evaluar y usar con responsabilidad.","Las conferencias del lunes me mostraron el panorama: los sesgos que pueden tener los algoritmos, cómo los agentes y los LLMs están cambiando el trabajo de un desarrollador y por qué la persona sigue siendo el punto más débil en la seguridad. Los talleres fueron lo más valioso para mí, porque me hicieron pasar de la teoría a la práctica: entrené y evalué modelos de Machine Learning con Scikit-Learn y entendí qué pasa del lado del servidor cuando una aplicación falla.","También me llevo algo que no es técnico: las pláticas de Francisco Xavier Callejas y de Duilio Carrillo me recordaron que la actitud, la disciplina y saber cuándo hacer una pausa son tan importantes como cualquier lenguaje de programación. Como futuro ingeniero en desarrollo de software, quiero ser alguien que use la tecnología con criterio, ética y constancia."];
const PERSONAL_GOAL = {"goal":"Antes de terminar el próximo cuatrimestre, desarrollar y publicar mi propio proyecto de Machine Learning con Python y Scikit-Learn.","steps":["Reforzar Python, estadística básica y manejo de datos con Pandas.","Elegir un problema real de mi entorno (escuela o comunidad) y conseguir datos para resolverlo con un modelo predictivo.","Publicarlo en GitHub con buena documentación y aplicar lo aprendido de seguridad (2FA, validación de entradas, manejo de errores).","Usar asistentes de IA en mi flujo de trabajo, revisando siempre el código que generan."],"signature":"— Obed Guzmán Flores"};
