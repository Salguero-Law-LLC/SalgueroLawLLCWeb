/**
 * Home page content (route "/").
 * ------------------------------------------------------------
 * Every text, number and image on the home page lives here.
 * Edit the values; the components in src/components/home/ render them.
 * Icons are SVG path data drawn on the grid noted next to each set.
 * Testimonial names and figures are placeholders – replace with real data.
 */
import { siteConfig } from "@/config/site";
import { eyebrowIcons, flowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";
import type { PillTone } from "@/config/pages/types";

export const hero = {
  /** The heading is split in two lines; the animated waveform sits between "titleStart" and "titleEnd". */
  titleStart: "Negocios globales,",
  titleEnd: "estructurados",
  titleLine2: "con claridad legal y fiscal",
  description:
    "Firma con presencia en Estados Unidos que asesora a empresarios, inversionistas y profesionales para internacionalizar sus negocios, optimizar su carga tributaria y estructurar eficientemente sus operaciones.",
  primary: { label: "Agendar consulta", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo (src/assets/images). */
  image: "/images/home/hero-background.png",

  /** The flow diagram under the buttons (desktop and tablet). */
  flow: {
    label: "Cómo trabajamos tu caso, paso a paso",
    note: "Diagnóstico integral\nantes de constituir",
    inputs: [
      { label: "Tu empresa actual", icon: flowIcons.phone },
      { label: "Objetivos y países", icon: flowIcons.chat },
      { label: "Documentación", icon: flowIcons.fax },
    ],
    steps: [
      { label: "Analizamos tu caso", icon: flowIcons.plusCircle },
      { label: "Diseñamos la estructura", icon: flowIcons.calendar },
      { label: "Implementamos y damos seguimiento", icon: flowIcons.check },
    ],
    outputs: [
      { label: "Estructura fiscal", icon: flowIcons.calendar },
      { label: "Estructura corporativa", icon: flowIcons.chart },
      { label: "Protección patrimonial", icon: flowIcons.inbox },
    ],
    call: {
      name: "Salguero Law",
      status: "Analizando tu caso",
      live: "EN VIVO",
      message: "Revisamos tu situación jurídica, fiscal, corporativa y patrimonial para diseñar una solución a tu medida.",
      replies: ["Agendar análisis", "Ver servicios"],
    },
  },
};

/** "360°" section: big number in the middle, photos and mini cards around it. */
export const resolved = {
  stat: "360°",
  title: "De tu situación revisada antes de proponer una estructura",
  description: "No nos limitamos a constituir sociedades: analizamos integralmente tu caso para diseñar soluciones eficientes y alineadas con la normativa internacional.",
  /** Photos around the number (decorative, so no alt text needed). */
  photos: {
    reader: "/images/home/triunfo_empresarial.jpg",
    family: "/images/home/hombre_de_negocios.jpg",
    corridor: "/images/home/business.jpg",
    hands: "/images/home/empresas.jpg",
  },
  callLog: {
    name: "Diagnóstico inicial",
    time: "Paso 1",
    rows: [
      { label: "Revisión fiscal", time: "Completada" },
      { label: "Estructura propuesta", time: "En revisión" },
    ],
  },
  insurance: {
    title: "Revisión patrimonial…",
    date: "Hoy",
    badge: "Validado",
    plan: "Holdings y sociedades",
    member: "Expediente ··· 4471",
    status: "Activo",
  },
  weekly: {
    title: "Resumen de tu caso…",
    rows: [
      { label: "Áreas analizadas", value: "4", accent: true },
      { label: "Jurisdicciones consideradas", value: "MX · EE. UU. · ES", accent: true },
      { label: "Servicios disponibles", value: "6 líneas", accent: true },
      { label: "Pendientes de tu parte", value: "1", accent: false },
    ],
  },
  refill: { title: "Propuesta de estructura enviada a revisión", meta: "Tu caso · hoy" },
};

/** "Results" band: testimonial + four numbers on the navy gradient. */
export const results = {
  eyebrow: { label: "Resultados", icon: eyebrowIcons.s, tone: "white" as const },
  title: "Lo que una estructura bien diseñada\n",
  titleMuted: "puede hacer por tu negocio",
  quote: {
    /** The quote is split in three parts; `highlight` is shown in gold. */
    before: "“Con Salguero Law ",
    highlight: "analizamos todo antes de constituir",
    after: ": lo jurídico, lo fiscal, lo corporativo y lo patrimonial. Recién entonces diseñamos. Esa es la diferencia.”",
    name: "Joann Salguero",
    role: "CEO y fundador de Salguero Law",
    image: "/images/home/Joann-Salguero-Guerro.png",
    imageAlt: "Retrato de un cliente corporativo",
  },
  /** Numbers count up when they scroll into view (prefix and suffix are kept). */
  stats: [
    { value: "6", label: "Líneas de servicio\nespecializado", count: true },
    { value: "4", label: "Áreas analizadas\nen cada caso", count: true },
    { value: "3", label: "Jurisdicciones\ncubiertas", count: true },
    { value: "360°", label: "Visión integral\nde tu operación", count: false },
  ],
};

/** "How it works": four jobs, switched by tabs (and by scrolling on desktop). */
export const jobs = {
  eyebrow: { label: "Cómo trabajamos", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "Un método claro,\n",
  titleMuted: "de principio a fin.",
  description:
    "Internacionalizar sin un diagnóstico previo suele salir caro. Empezamos con una sola línea de servicio o diseñamos la estructura completa.",
  live: "Desde la primera consulta",
  tabsLabel: "Fases del método Salguero Law",
  items: [
    {
      id: "answer",
      label: "Diagnosticar",
      title: "Entendemos tu punto de partida.",
      description: "Revisamos tu situación jurídica, fiscal, corporativa y patrimonial, y dónde operas hoy: México, Estados Unidos o España.",
    },
    {
      id: "schedule",
      label: "Diseñar",
      title: "Una estructura a tu medida.",
      description: "Comparamos jurisdicciones y diseñamos la estructura fiscal y corporativa alineada con la normativa internacional.",
    },
    {
      id: "verify",
      label: "Implementar",
      title: "Constitución y operación ordenadas.",
      description: "Constituimos sociedades, coordinamos la banca internacional y dejamos tu operación lista para crecer.",
    },
    {
      id: "follow-up",
      label: "Acompañar",
      title: "Seguimiento continuo.",
      description: "Damos seguimiento a obligaciones, cambios normativos y nuevas etapas de tu expansión internacional.",
    },
  ],

  /** Mock-up content for each job (illustrations built in HTML/CSS). */
  answer: {
    channels: ["Consulta", "Videollamada", "Correo"],
    live: "En curso",
    header: { title: "Conversaciones con clientes", meta: "3 casos activos · 0 en espera" },
    conversations: [
      { name: "Llamada · Cliente MX", text: "Quiere expandirse a EE. UU.", status: "Analizando", avatar: "/images/home/avatar-maya-call.png" },
      { name: "Correo · Inversionista", text: "Revisa su estructura fiscal", status: "Respondido", avatar: "/images/home/avatar-daniel-text.png" },
      { name: "Videollamada · Emprendedor", text: "Holding internacional", status: "Agendado", avatar: "/images/home/avatar-ana-chat.png" },
    ],
  },
  schedule: {
    calendar: "Cronograma · Semana del 16 nov",
    doctorAvatar: "/images/home/avatar-dr-patel.jpg",
    synced: "Plan sincronizado",
    days: ["Lun", "Mar", "Mié", "Jue", "Vie"],
    times: ["9:00", "9:30", "10:00", "10:30", "11:00"],
    /** Slot state per day and time: 0 = taken, 1 = open, 2 = just booked. */
    slots: [
      [0, 1, 0, 0, 1],
      [1, 0, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 2, 1],
      [1, 0, 0, 1, 0],
    ],
    quote: "“El jueves por la mañana me funciona.”",
    booked: { title: "Cliente · Sesión de diseño", meta: "Jue, 19 nov · 10:30 · Equipo Salguero Law", status: "Agendado" },
    sms: "Confirmación enviada a tu correo",
    patientAvatar: "/images/home/avatar-maya.jpg",
  },
  verify: {
    patient: { name: "Caso MX · Nuevas operaciones", plan: "Revisión fiscal y corporativa", status: "Validado", avatar: "/images/home/avatar-daniel.jpg" },
    rows: [
      { label: "Situación jurídica", value: "Revisada" },
      { label: "Carga tributaria", value: "Optimizable" },
      { label: "Estructura actual", value: "Documentada" },
      { label: "Riesgo patrimonial", value: "Evaluado" },
      { label: "Jurisdicciones propuestas", value: "MX · EE. UU. · ES" },
    ],
    timer: "Revisión inicial en 48 h",
    payer: { label: "Equipo legal-fiscal", status: "200 OK" },
    note: "Resumen compartido con el cliente",
  },
  followUp: {
    timeline: [
      { tag: "48 h antes", title: "Recordatorio de sesión", text: "“Nos vemos el jueves 10:30. Confirma asistencia.”", status: "Enviado", tone: "blue" as PillTone, avatar: "/images/home/avatar-maya.jpg" },
      { tag: "Cliente confirmó", title: "Sesión agendada", text: "Confirmado por correo", status: "Confirmado", tone: "mint" as PillTone, avatar: "/images/home/avatar-maya.jpg" },
      { tag: "Hito completado", title: "Sociedad constituida", text: "Cliente registrado en 4 días", status: "Completado", tone: "violet" as PillTone, avatar: "/images/home/avatar-ana.jpg" },
      { tag: "Seguimiento", title: "Revisión trimestral", text: "“¿Cómo avanzó la operación?” · Revisión programada", status: "Programado", tone: "grey" as PillTone, avatar: "/images/home/avatar-daniel.jpg" },
    ],
    phone: {
      sender: "Salguero Law",
      incoming: "Nos vemos el jueves 10:30. Responde SÍ para confirmar.",
      reply: "SÍ",
      confirmed: "Confirmado ✓",
    },
  },
};

/** "Built for how clinics work": six feature cards, each with a small mock-up. */
export const platform = {
  eyebrow: {
    label: "Servicios",
    icon: "M8.87 8.87h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z",
    tone: "violet" as const,
  },
  title: "Seis líneas, un solo equipo",
  description: "Soluciones estratégicas para que tu empresa opere con eficiencia fiscal y respaldo legal en cada país.",
  /** Card order = grid order (left to right, top to bottom). */
  cards: {
    records: {
      title: "Planificación fiscal internacional",
      description: "Optimizamos tu carga tributaria dentro de la normativa vigente.",
      record: "Ficha fiscal",
      doctor: { name: "Equipo fiscal", time: "Revisión anual", avatar: "/images/home/pexels-pavel-danilyuk-8112138.jpg" },
      notes: "Notas del caso",
    },
    language: {
      title: "Internacionalización empresarial",
      description: "Expandimos tu negocio a nuevos mercados con estructura legal sólida.",
      code: "ES",
      quote: "“¿En qué país quieres operar primero?”",
      meta: "México · EE. UU. · España",
    },
    handoff: {
      title: "Constitución de sociedades",
      description: "Constituimos en Estados Unidos y otras jurisdicciones, listo para operar.",
      person: { name: "Equipo corporativo", topic: "Delaware", avatar: "/images/home/pexels-mart-production-7255424.jpg" },
      summary: "Expediente entregado",
      status: "En curso",
    },
    log: {
      title: "Estructuras corporativas y holdings",
      description: "Diseñamos holdings y estructuras internacionales ordenadas y eficientes.",
      heading: "Casos recientes",
      calls: [
        { name: "Holding MX–EE. UU.", topic: "Estructura", status: "Diseñado", transferred: false, avatar: "/images/home/avatar-maya-small.png" },
        { name: "Operación ES", topic: "Expansión", status: "En curso", transferred: false, avatar: "/images/home/avatar-daniel-small.png" },
        { name: "Reestructura fiscal", topic: "Revisión", status: "Derivado", transferred: true, avatar: "/images/home/avatar-tom.png" },
      ],
    },
    rules: {
      title: "Estructuración patrimonial",
      description: "Protegemos tu patrimonio con estructuras alineadas a tus objetivos.",
      filled: "+1 estructura activa",
      doctor: { name: "Cliente MX", time: "Patrimonio familiar", avatar: "/images/home/pexels-tima-miroshnichenko-7567302.jpg" },
    },
    safety: {
      title: "Banca internacional",
      description: "Te asesoramos para operar con banca internacional de forma eficiente.",
      quote: "“Necesito abrir cuentas para mi holding”",
      line: { name: "Equipo de banca", status: "Conectado ahora" },
    },
  },
};

/** "Security": four steps (tabs) with a card each, then three numbers. */
export const security = {
  eyebrow: {
    label: "Enfoque",
    icon: "M11.78 13.95l1.64 1.64 2.95-3.11M13.99 8.05l5.33 2.05v3.69c0 3.12-2.29 5.25-5.33 6.15-3.03-.9-5.33-3.03-5.33-6.15V10.1l5.33-2.05Z",
    tone: "white" as const,
  },
  title: "Análisis integral en cada caso.\n",
  titleAccent: "Cuatro miradas, una sola solución.",
  tabsLabel: "Las cuatro áreas que analiza Salguero Law",
  cta: { label: "Agendar consulta", href: siteConfig.cta.href },
  steps: [
    {
      label: "Jurídico",
      title: "Respaldo legal\ndesde el inicio",
      description: "Revisamos contratos, obligaciones y riesgos legales antes de constituir o reestructurar cualquier operación.",
      card: {
        title: "Revisión jurídica",
        number: "",
        rows: [
          { label: "Contratos y estatutos", status: "Revisado", blocked: false },
          { label: "Obligaciones por país", status: "Revisado", blocked: false },
          { label: "Riesgos legales", status: "Mapeados", blocked: false },
        ],
      },
    },
    {
      label: "Fiscal",
      title: "Carga tributaria\nbajo control",
      description: "Analizamos cómo impuestos y tratados afectan tu operación para diseñar una estructura fiscalmente eficiente.",
      card: {
        title: "Revisión fiscal",
        number: "02",
        rows: [
          { label: "México · Operación local", status: "Analizado", blocked: false },
          { label: "EE. UU. · Estructura", status: "Analizado", blocked: false },
          { label: "España · Expansión", status: "Pendiente", blocked: true },
        ],
      },
    },
    {
      label: "Corporativo",
      title: "La estructura\nque tu negocio necesita",
      description: "Holdings, filiales y sociedades diseñadas según tus objetivos, socios y países de operación.",
      card: {
        title: "Estructura corporativa",
        number: "03",
        rows: [
          { label: "Holding internacional", status: "Diseñado", blocked: false },
          { label: "Filiales por país", status: "Diseñado", blocked: false },
          { label: "Gobierno corporativo", status: "Definido", blocked: false },
        ],
      },
    },
    {
      label: "Patrimonial",
      title: "Tu patrimonio,\nprotegido",
      description: "Estructuramos activos y operaciones para proteger el patrimonio personal y familiar de forma ordenada.",
      card: {
        title: "Protección patrimonial",
        number: "04",
        rows: [
          { label: "Activos personales", status: "Protegidos", blocked: false },
          { label: "Patrimonio familiar", status: "Estructurado", blocked: false },
          { label: "Plan de continuidad", status: "Listo", blocked: false },
        ],
      },
    },
  ],
  statsLabel: "Confidencialidad y cumplimiento en cada etapa.",
  stats: [
    { value: "4", label: "Áreas analizadas\nen cada caso", count: true },
    { value: "100%", label: "De los casos con\ndiagnóstico previo", count: false },
    { value: "MX·US·ES", label: "Países de operación\ncubiertos", count: false },
  ],
};

/** FAQ (shared Faq component; also used for the FAQPage JSON-LD). */
export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Preguntas\n",
    titleMuted: "frecuentes",
    description: "Respuestas directas sobre nuestros servicios, el método y el programa de Partners.",
  },
  items: [
    {
      question: "¿En qué países operan?",
      answer: "Tenemos presencia en Estados Unidos y operamos en México, Estados Unidos y España, además de constituir sociedades en otras jurisdicciones según el caso.",
    },
    {
      question: "¿Solo constituyen sociedades?",
      answer: "No. Analizamos integralmente la situación jurídica, fiscal, corporativa y patrimonial de cada cliente para diseñar soluciones personalizadas y eficientes.",
    },
    {
      question: "¿Qué servicios ofrecen exactamente?",
      answer: "Planificación fiscal internacional, internacionalización empresarial, constitución de sociedades, estructuras corporativas y holdings, estructuración patrimonial y banca internacional.",
    },
    {
      question: "¿Cómo protegen la información de mi caso?",
      answer: "Cada caso se maneja con confidencialidad. Analizamos tu información de forma integral antes de proponer cualquier estructura.",
    },
    {
      question: "¿Cómo empiezo?",
      answer: "Agenda una consulta: revisamos tu situación actual y definimos el siguiente paso, ya sea una sola línea de servicio o la estructura completa.",
    },
    {
      question: "¿Qué es el Referral Partner Program?",
      answer: "Puedes ofrecer nuestros servicios a tus clientes o contactos y recibir una comisión del 5 % por cada servicio efectivamente contratado y pagado. Nosotros nos encargamos de todo lo demás.",
    },
  ],
};
