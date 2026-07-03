import { QuizQuestion, TrueFalseStatement, MemoryCard, EmotionMatch } from "./types";

// 1. ¿Qué es la salud mental?
export const WHAT_IS_MENTAL_HEALTH = [
  {
    id: "emociones",
    title: "😊 Emociones",
    description: "Cómo nos sentimos en el día a día. Todas las emociones son válidas (alegría, pena, rabia, miedo). Aprender a sentirlas y expresarlas es el primer paso para estar bien.",
    color: "from-pink-500 to-rose-600 animate-pulse-slow",
    iconName: "Heart"
  },
  {
    id: "pensamientos",
    title: "🧠 Pensamientos",
    description: "La forma en que procesamos el mundo y dialogamos con nosotros mismos. Cuidar nuestra mente es flexibilizar nuestros pensamientos y hablarnos con amabilidad.",
    color: "from-blue-500 to-indigo-600",
    iconName: "Brain"
  },
  {
    id: "relaciones",
    title: "❤️ Relaciones",
    description: "La conexión con nuestra familia, amigos y comunidad en Chañaral. Construir vínculos sanos y de apoyo recíproco es nuestro mayor pilar de resiliencia.",
    color: "from-emerald-500 to-teal-600",
    iconName: "Users"
  }
];

// 2. ¿Cómo cuidarla?
export const HOW_TO_CARE = [
  {
    title: "Dormir Bien",
    subtitle: "Sueño reparador",
    description: "Duerme entre 7 y 8 horas diarias. El sueño ayuda a consolidar la memoria y a regular el estado de ánimo.",
    icon: "Moon",
    color: "text-indigo-400 bg-indigo-500/10"
  },
  {
    title: "Ejercicio Diario",
    subtitle: "Mueve tu cuerpo",
    description: "Camina por la playa de Chañaral, corre o estírate. Libera endorfinas que combaten el estrés de forma natural.",
    icon: "Dumbbell",
    color: "text-emerald-400 bg-emerald-500/10"
  },
  {
    title: "Familia y Redes",
    subtitle: "Espacios de amor",
    description: "Dedica tiempo de calidad para conversar cara a cara con tus seres queridos y fortalecer lazos de confianza.",
    icon: "Users",
    color: "text-amber-400 bg-amber-500/10"
  },
  {
    title: "Naturaleza",
    subtitle: "Contacto puro",
    description: "Visita el Parque Nacional Pan de Azúcar o contempla el atardecer en el puerto para calmar tu sistema nervioso.",
    icon: "Trees",
    color: "text-teal-400 bg-teal-500/10"
  },
  {
    title: "Alimentación Sana",
    subtitle: "Nutre tu mente",
    description: "Come frutas, verduras y mantente hidratado. Una flora intestinal sana favorece la síntesis de serotonina.",
    icon: "Utensils",
    color: "text-pink-400 bg-pink-500/10"
  },
  {
    title: "Descanso Activo",
    subtitle: "Tiempo para ti",
    description: "Desconéctate de las pantallas. Practica pasatiempos que disfrutes profundamente sin culpas.",
    icon: "Coffee",
    color: "text-sky-400 bg-sky-500/10"
  },
  {
    title: "Respirar",
    subtitle: "Calma inmediata",
    description: "Realiza respiraciones conscientes cuando sientas desborde emocional. Oxigena tu cerebro y detén la ansiedad.",
    icon: "Wind",
    color: "text-purple-400 bg-purple-500/10"
  }
];

// 3. Semáforo Mental Interactivo
export const TRAFFIC_LIGHT_DATA = {
  red: {
    color: "bg-red-500 shadow-lg shadow-red-500/50",
    name: "ALERTA - Rojo",
    status: "¡Alto! Necesitas detenerte y buscar apoyo.",
    symptoms: [
      "Sentimientos intensos de agobio, desesperanza o ganas de desaparecer.",
      "Insomnio severo, llanto frecuente o aislamiento total de tus redes.",
      "Consumo problemático de alcohol o drogas para escapar del dolor.",
      "Ansiedad paralizante o irritabilidad constante y desproporcionada."
    ],
    recommendations: [
      "No pases por esto solo/a. Llama inmediatamente al Fono de Prevención de Suicidio *4141.",
      "Acude al Servicio de Urgencia del Hospital de Chañaral (Arturo Prat 1000).",
      "Pide a una persona de total confianza que te acompañe y no te deje solo/a.",
      "Comunícate de inmediato con los equipos de salud mental del CESFAM."
    ]
  },
  yellow: {
    color: "bg-amber-400 shadow-lg shadow-amber-400/50",
    name: "ADVERTENCIA - Amarillo",
    status: "¡Atención! Es momento de reajustar y cuidarte.",
    symptoms: [
      "Estrés frecuente, dolores de cabeza o tensión muscular recurrente.",
      "Cambios leves de ánimo, desmotivación o cansancio injustificado.",
      "Problemas ocasionales para conciliar el sueño.",
      "Descuido de pasatiempos y distanciamiento de amigos."
    ],
    recommendations: [
      "Conversa con un profesional en tu CESFAM de Chañaral.",
      "Aplica técnicas de respiración consciente (como nuestra guía interactiva de respiración).",
      "Pon límites a las responsabilidades y asegúrate de dormir mínimo 7 horas.",
      "Pide ayuda con las tareas domésticas o laborales; comparte tu sentir con un ser querido."
    ]
  },
  green: {
    color: "bg-emerald-500 shadow-lg shadow-emerald-500/50",
    name: "BIENESTAR - Verde",
    status: "¡Sigue así! Mantén tus hábitos de salud mental.",
    symptoms: [
      "Sentimiento general de tranquilidad y optimismo.",
      "Energía física y mental para realizar tus tareas diarias.",
      "Relaciones interpersonales fluidas, con comunicación abierta.",
      "Capacidad para reconocer y gestionar el estrés leve de forma sana."
    ],
    recommendations: [
      "Continúa practicando tus pasatiempos favoritos.",
      "Sigue apoyando a tu comunidad en Chañaral: un pequeño gesto por otros nutre tu bienestar.",
      "Mantén rutinas ordenadas de sueño, ejercicio y alimentación.",
      "Practica la gratitud diaria: anota 3 cosas buenas que te hayan ocurrido hoy."
    ]
  }
};

// 4. Factores Protectores
export const PROTECTIVE_FACTORS = [
  { name: "Familia unida", icon: "Home", color: "from-pink-500 to-rose-500", desc: "El calor del hogar es un refugio incondicional contra la tormenta." },
  { name: "Amigos leales", icon: "Users", color: "from-blue-500 to-sky-500", desc: "Conversar y reír con amigos alivia el peso de cualquier problema." },
  { name: "Deporte y salud", icon: "Dumbbell", color: "from-emerald-500 to-teal-500", desc: "El movimiento renueva la energía y despeja los nubarrones mentales." },
  { name: "Mascotas", icon: "Smile", color: "from-amber-500 to-orange-500", desc: "Compañía pura que brinda afecto incondicional sin juzgar." },
  { name: "Dormir bien", icon: "Moon", color: "from-indigo-500 to-violet-500", desc: "El descanso repara el cuerpo y equilibra las sustancias del cerebro." },
  { name: "Naturaleza", icon: "Trees", color: "from-teal-500 to-emerald-500", desc: "El mar de Chañaral y la brisa marina nos conectan con el presente." },
  { name: "Comunidad activa", icon: "Heart", color: "from-purple-500 to-fuchsia-500", desc: "Participar y sentir que somos parte de un todo nos da un propósito." },
  { name: "Esperanza viva", icon: "Sparkles", color: "from-yellow-400 to-amber-500", desc: "La firme convicción de que las cosas pueden mejorar con apoyo." }
];

// 5. Factores de Riesgo
export const RISK_FACTORS = [
  { name: "Alcohol", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Depresor del sistema nervioso que magnifica el sufrimiento emocional." },
  { name: "Drogas", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Alteran los neurotransmisores del cerebro y aumentan la inestabilidad." },
  { name: "Violencia", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Destruye el autoestima y el sentido de seguridad básico de las personas." },
  { name: "Estrés crónico", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Agota las energías físicas y psicológicas, abriendo paso a crisis." },
  { name: "Soledad extrema", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "La falta de vínculos significativos incrementa la rumiación de dolor." },
  { name: "Bullying / Acoso", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Ataque constante a la dignidad que genera profundas heridas emocionales." },
  { name: "Ansiedad desbordada", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Estado de alerta constante que desgasta el corazón y los pensamientos." },
  { name: "Depresión", icon: "XCircle", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Una enfermedad real que nubla la visión del futuro, pero que TIENE tratamiento." }
];

// 6. Prevención del Suicidio - Mensajes de Esperanza
export const SUICIDE_PREVENTION_MESSAGES = [
  { text: "Tu vida tiene un valor incalculable. Aunque el camino se sienta oscuro hoy, siempre hay una alternativa para salir adelante.", title: "No Estás Solo/a" },
  { text: "El dolor emocional que sientes hoy es real, pero es transitorio. Con el apoyo adecuado, este sufrimiento va a disminuir.", title: "El dolor pasará" },
  { text: "Pedir ayuda no es un signo de debilidad; es el acto de valentía más grande que puedes tomar para recuperar tu vida.", title: "Un Acto de Valentía" },
  { text: "Hay profesionales en Chañaral capacitados y listos para escucharte con absoluto cariño, respeto y confidencialidad.", title: "Apoyo a tu lado" }
];

// 7. ¿Cómo ayudar? (Pasos interactivos)
export const HOW_TO_HELP_STEPS = [
  {
    num: "1️⃣",
    title: "Escucha",
    short: "Con empatía y sin juzgar",
    desc: "Permite que la persona se desahogue. Evita frases vacías como 'pon de tu parte' o 'no es para tanto'. Escucha con atención y valida su dolor emocional."
  },
  {
    num: "2️⃣",
    title: "Acompaña",
    short: "Hazte presente",
    desc: "Demuestra que estás ahí. El aislamiento empeora el dolor. No es necesario tener todas las respuestas; el simple hecho de estar físicamente o enviar un mensaje salva vidas."
  },
  {
    num: "3️⃣",
    title: "Pregunta",
    short: "Habla del tema con valentía",
    desc: "Preguntar directamente: '¿Has estado pensando en hacerte daño?' NO induce al acto. Al contrario, libera a la persona, dándole un espacio seguro para confesar lo que sufre."
  },
  {
    num: "4️⃣",
    title: "Busca ayuda",
    short: "Conecta con profesionales",
    desc: "Acompaña a la persona al Hospital de Chañaral, al CESFAM o anímala a marcar al *4141. No guardes el secreto si su vida corre peligro; busca siempre apoyo profesional."
  }
];

// 8. ¿Dónde pedir ayuda en Chañaral?
export const EMERGENCY_CONTACTS = [
  {
    name: "Línea de Prevención del Suicidio",
    number: "*4141",
    desc: "Fono nacional del Ministerio de Salud. Gratuito, confidencial, atiende psicólogos especializados las 24 horas, los 365 días del año.",
    action: "Llamar ahora",
    color: "from-rose-500 to-pink-600 hover:shadow-rose-500/55",
    phoneUrl: "tel:*4141"
  },
  {
    name: "Urgencia Hospital de Chañaral",
    number: "Hospital",
    desc: "Servicio de Urgencias disponible 24/7. Ubicado en Arturo Prat N°1000, Chañaral. Atención inmediata para crisis emocionales graves.",
    action: "Ver Ubicación",
    color: "from-blue-500 to-indigo-600 hover:shadow-blue-500/55",
    phoneUrl: "tel:522463200" // Fono simulado de red hospitalaria
  },
  {
    name: "SAMU (Ambulancia)",
    number: "131",
    desc: "Fono de emergencias médicas en caso de riesgo inminente de vida. Envío rápido de ambulancia y paramédicos.",
    action: "Llamar 131",
    color: "from-amber-500 to-orange-600 hover:shadow-amber-500/55",
    phoneUrl: "tel:131"
  },
  {
    name: "Carabineros de Chile",
    number: "133",
    desc: "Fono de emergencia policial. Brindan auxilio primario y traslados de emergencia en situaciones críticas comunitarias.",
    action: "Llamar 133",
    color: "from-sky-500 to-blue-600 hover:shadow-sky-500/55",
    phoneUrl: "tel:133"
  }
];

// 9. JUEGOS DATA

// A. Quiz del Bienestar
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "¿Hablar directamente sobre ideas suicidas con una persona en riesgo aumenta el peligro de que lo haga?",
    options: ["Sí, le da ideas que no tenía.", "No, disminuye la tensión emocional y abre las puertas para buscar ayuda."],
    correctIndex: 1,
    explanation: "¡Mito derribado! Preguntar abiertamente es preventivo. Libera a la persona de la angustia de guardar el secreto y le permite sentirse comprendida y apoyada."
  },
  {
    question: "¿Cuál es la principal línea telefónica gratuita en Chile especializada en la prevención del suicidio?",
    options: ["133 de Carabineros", "*4141 (Línea de Prevención)", "131 del SAMU", "Fono Familia 149"],
    correctIndex: 1,
    explanation: "El fono *4141 es una línea directa y gratuita implementada por el Ministerio de Salud de Chile para brindar ayuda inmediata por psicólogos capacitados."
  },
  {
    question: "¿Qué debes hacer si un amigo te pide guardar el secreto de que quiere atentar contra su vida?",
    options: ["Guardar el secreto por lealtad.", "Romper el secreto y contactar inmediatamente a adultos de confianza o servicios de salud."],
    correctIndex: 1,
    explanation: "¡La lealtad no vale más que una vida! En casos de riesgo de vida, nunca se debe guardar el secreto. Busca ayuda profesional de inmediato."
  },
  {
    question: "¿Es la salud mental algo secundario frente a la salud física?",
    options: ["Sí, la salud física es lo único vital.", "No, no hay salud sin salud mental; ambas están profundamente conectadas."],
    correctIndex: 1,
    explanation: "La OMS define la salud como un estado de completo bienestar físico, mental y social. Nuestra salud mental influye directamente en nuestro cuerpo."
  }
];

// B. Verdadero o Falso
export const TRUE_FALSE_STATEMENTS: TrueFalseStatement[] = [
  {
    statement: "La depresión es simplemente debilidad de carácter y flojera.",
    isTrue: false,
    explanation: "La depresión es una enfermedad clínica real, asociada a alteraciones en la química cerebral y factores psicosociales. Requiere empatía y apoyo profesional, no críticas."
  },
  {
    statement: "Cualquiera de nosotros puede pasar por una crisis de salud mental en algún momento de la vida.",
    isTrue: true,
    explanation: "La vulnerabilidad emocional es parte de ser humanos. Situaciones de estrés, pérdidas, o eventos traumáticos nos pueden afectar a todos por igual."
  },
  {
    statement: "Hacer ejercicio físico de forma regular reduce significativamente los síntomas de la ansiedad leve.",
    isTrue: true,
    explanation: "El ejercicio regular quema el cortisol (hormona del estrés) y estimula la dopamina y las endorfinas, promoviendo calma y claridad mental."
  },
  {
    statement: "Quien dice que se va a suicidar solo quiere llamar la atención y nunca lo hará.",
    isTrue: false,
    explanation: "¡Mito muy peligroso! Toda advertencia o expresión de deseos de morir debe tomarse siempre en serio. La mayoría de las personas que se suicidan dieron avisos previos."
  }
];

// C. Relacionar Emociones
export const EMOTIONS_MATCH: EmotionMatch[] = [
  { emotion: "Pena / Tristeza", description: "Nos invita a recogernos, procesar las pérdidas y buscar el consuelo de otros.", color: "border-blue-500/50 text-blue-400 bg-blue-950/20" },
  { emotion: "Rabia / Enojo", description: "Nos señala injusticias o límites traspasados. Nos da fuerza para protegernos sanamente.", color: "border-rose-500/50 text-rose-400 bg-rose-950/20" },
  { emotion: "Miedo / Temor", description: "Nos alerta ante un peligro para ponernos a salvo. Requiere calma para medir el riesgo real.", color: "border-amber-500/50 text-amber-400 bg-amber-950/20" },
  { emotion: "Alegría / Gozo", description: "Nos recarga de energía vital, nos motiva a repetir experiencias sanas y a compartir.", color: "border-emerald-500/50 text-emerald-400 bg-emerald-950/20" }
];

// D. Memorice Emojis (Needs duplicates in memory component)
export const MEMORY_BASE_EMOJIS = [
  { emoji: "🧠", label: "Mente" },
  { emoji: "🌱", label: "Crecimiento" },
  { emoji: "❤️", label: "Amor" },
  { emoji: "☀️", label: "Esperanza" },
  { emoji: "🫂", label: "Apoyo" },
  { emoji: "🌊", label: "Calma" }
];

// E. Desafíos Diarios
export const DAILY_CHALLENGES = [
  "Llama a un amigo con quien no hables hace tiempo y pregúntale genuinamente cómo se siente hoy.",
  "Haz 3 minutos de respiración consciente guiada usando nuestro respirador interactivo.",
  "Escribe en un papel o en tu mente 3 cosas por las que te sientes agradecido/a hoy en tu vida.",
  "Camina durante 15 minutos contemplando conscientemente el mar o las dunas de Chañaral.",
  "Hoy háblate con amabilidad: cuando cometas un error, dite a ti mismo/a lo que le dirías a tu mejor amigo.",
  "Apaga todas tus pantallas 45 minutos antes de dormir para permitir un sueño profundo y reparador."
];

// 11. Frases Motivacionales
export const MOTIVATIONAL_PHRASES = [
  "No estás solo/a en esto, Chañaral camina contigo.",
  "Hablar sobre lo que nos duele también es sanar el alma.",
  "La salud mental merece el mismo respeto y cuidado que la salud física.",
  "Un pequeño gesto de cariño puede salvar o transformar completamente una vida.",
  "Pedir ayuda no es rendirse, es dar el paso más valiente hacia tu sanación.",
  "Incluso la noche más oscura dará paso al amanecer sobre el océano de Chañaral.",
  "Tu mente es tu hogar; trátate con el respeto y amor que le darías a un invitado preciado.",
  "El bienestar no es la ausencia de problemas, sino la fuerza colectiva para superarlos."
];
