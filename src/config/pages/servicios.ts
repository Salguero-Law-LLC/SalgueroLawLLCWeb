/**
 * Servicios page content (route "/servicios").
 * ------------------------------------------------------------
 * Every text, number and image on the Servicios page lives here.
 * Edit the values; the components in src/components/platform/ render them.
 * Image paths point to files in src/assets/images (rendered with getImage()).
 * Testimonial names are placeholders – replace with real clients.
 */
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";

/** Extra eyebrow icon (28×28 grid, stroke only): four squares. */
const gridIcon =
  "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z";

const img = (file: string) => `/images/platform/${file}`;

export const meta = {
  title: "Servicios",
  description:
    "Planificación fiscal internacional, internacionalización empresarial, constitución de sociedades, estructuras corporativas y holdings, estructuración patrimonial y banca internacional.",
};

/* ------------------------------------------------------------------ Hero */

export const hero = {
  /** Use "\n" for the line break from the design. */
  title: "Fiscalidad, estructuración\ny expansión internacional",
  description:
    "Soluciones estratégicas para empresarios, inversionistas y profesionales que buscan internacionalizar sus negocios y optimizar su operación con respaldo legal.",
  cta: { label: "Agendar consulta", href: siteConfig.cta.href },
  image: img("hero-front-desk.png"),
};

/* ---------------------------------------------------------- How it works */

export type Tone = "blue" | "green" | "violet" | "grey" | "sky";

export interface Job {
  /** Used for element ids. */
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
}

export const howItWorks = {
  id: "proceso",
  heading: {
    eyebrow: { label: "Proceso de trabajo", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "Así diseñamos cada estructura.\n",
    titleMuted: "Paso a paso, sin sorpresas.",
    description:
      "Cada caso empieza con un diagnóstico integral. Puedes contratar una sola línea de servicio o trabajar la estructura completa con nuestro equipo.",
  },
  /** Accessible name of the job tabs. */
  tabsLabel: "Fases del proceso",
  /** Pill in the top right corner of every panel. */
  status: "En cada caso",
  jobs: [
    {
      id: "answer",
      number: "01",
      label: "Diagnosticar",
      title: "Entendemos tu situación actual.",
      description: "Analizamos lo jurídico, fiscal, corporativo y patrimonial de tu empresa y tus objetivos de expansión.",
    },
    {
      id: "schedule",
      number: "02",
      label: "Diseñar",
      title: "Comparamos jurisdicciones y estructuras.",
      description: "Te presentamos alternativas en México, Estados Unidos y España, con sus implicaciones fiscales y legales.",
    },
    {
      id: "verify",
      number: "03",
      label: "Implementar",
      title: "Constituimos y dejamos operando.",
      description: "Constituimos sociedades, ordenamos la documentación y coordinamos la banca internacional que necesites.",
    },
    {
      id: "follow-up",
      number: "04",
      label: "Acompañar",
      title: "Seguimiento de tu operación.",
      description: "Actualizamos tu estructura ante cambios normativos y nuevas etapas de crecimiento internacional.",
    },
  ] satisfies Job[],

  /** 01 Diagnosticar – canales de contacto y casos en análisis. */
  answer: {
    channels: ["Consulta", "Videollamada", "Correo"],
    live: "En curso",
    listTitle: "Casos en análisis ahora",
    listCount: "3 casos activos · 0 en espera",
    conversations: [
      { title: "Cliente · Ciudad de México", detail: "Busca expandirse a EE. UU.", status: "Analizando", avatar: img("avatar-maya.png") },
      { title: "Inversionista · España", detail: "Revisa su estructura fiscal", status: "Respondido", avatar: img("avatar-daniel.png") },
      { title: "Emprendedor · EE. UU.", detail: "Holding para sus operaciones", status: "Agendado", avatar: img("avatar-ana.png") },
    ],
  },

  /** 02 Diseñar – cronograma de trabajo. */
  schedule: {
    calendarTitle: "Cronograma · Semana del 16 nov",
    calendarAvatar: img("avatar-dr-patel-sm.jpg"),
    synced: "Plan sincronizado",
    days: ["Lun", "Mar", "Mié", "Jue", "Vie"],
    times: ["9:00", "9:30", "10:00", "10:30", "11:00"],
    /** One string per day, one letter per time: "-" taken, "o" open, "x" booked. */
    slots: ["-o--o", "o--o-", "--o--", "-o-xo", "o--o-"],
    quote: "“El jueves por la mañana me funciona.”",
    quoteAvatar: img("avatar-maya-2.jpg"),
    booking: {
      title: "Cliente · Sesión de diseño",
      detail: "Jue, 19 nov · 10:30 · Equipo Salguero Law",
      status: "Agendado",
      avatar: img("avatar-maya-2.jpg"),
    },
    confirmation: "Confirmación enviada a tu correo",
  },

  /** 03 Implementar – lista de verificación del caso. */
  verify: {
    patient: "Caso MX · Nuevas operaciones",
    plan: "Constitución y estructura fiscal",
    avatar: img("avatar-daniel-2.jpg"),
    status: "Validado",
    rows: [
      { label: "Situación jurídica", value: "Revisada" },
      { label: "Carga tributaria", value: "Optimizada" },
      { label: "Estructura corporativa", value: "Diseñada" },
      { label: "Riesgo patrimonial", value: "Cubierto" },
      { label: "Documentos constitutivos", value: "En trámite" },
    ],
    timer: "Avance actualizado en 48 h",
    api: { label: "Equipo legal-fiscal", status: "200 OK" },
    note: "Resumen de avance para el cliente",
  },

  /** 04 Acompañar – hitos y el canal con el cliente. */
  followUp: {
    events: [
      {
        when: "48 h antes",
        title: "Recordatorio de sesión",
        detail: "“Nos vemos el jueves 10:30. Confirma asistencia.”",
        status: "Enviado",
        tone: "blue" as Tone,
        avatar: img("avatar-maya-2.jpg"),
      },
      {
        when: "Cliente confirmó",
        title: "Sesión agendada",
        detail: "Confirmado por correo",
        status: "Confirmado",
        tone: "green" as Tone,
        avatar: img("avatar-maya-2.jpg"),
      },
      {
        when: "Hito completado",
        title: "Sociedad constituida",
        detail: "Registro completado en 4 días",
        status: "Completado",
        tone: "violet" as Tone,
        avatar: img("avatar-ana-2.jpg"),
      },
      {
        when: "Seguimiento",
        title: "Revisión trimestral",
        detail: "“¿Cómo avanzó la operación?” · Revisión programada",
        status: "Programado",
        tone: "grey" as Tone,
        avatar: img("avatar-daniel-2.jpg"),
      },
    ],
    phone: {
      sender: "Salguero Law",
      message: "Nos vemos el jueves 10:30. Responde SÍ para confirmar.",
      reply: "SÍ",
      confirmation: "Confirmado ✓",
    },
  },
};

/* ------------------------------------------------------------- Servicios */

export type FeatureArt = "records" | "language" | "handoff" | "calls" | "rules" | "safety";

export const features = {
  heading: {
    eyebrow: { label: "Servicios", icon: gridIcon, tone: "violet" as const },
    title: "Seis líneas de servicio",
    description: "Cada línea se integra con las demás para que tu estructura funcione como un todo.",
  },
  items: [
    {
      art: "records" as FeatureArt,
      title: "Planificación fiscal internacional",
      description: "Optimizamos tu carga tributaria con estructuras alineadas a la normativa internacional.",
      background: "#d6d7ea",
    },
    {
      art: "language" as FeatureArt,
      title: "Internacionalización empresarial",
      description: "Llevamos tu negocio a nuevos países con presencia legal y fiscal ordenada.",
      background: "#d6d7ea",
    },
    {
      art: "handoff" as FeatureArt,
      title: "Constitución de sociedades",
      description: "Constituimos en Estados Unidos y otras jurisdicciones, listo para operar.",
      background: "#e6e7f4",
    },
    {
      art: "calls" as FeatureArt,
      title: "Estructuras corporativas y holdings",
      description: "Diseñamos holdings y estructuras internacionales eficientes y transparentes.",
      background: "#fbf6e4",
    },
    {
      art: "rules" as FeatureArt,
      title: "Estructuración patrimonial",
      description: "Protegemos activos personales y familiares con estructuras a medida.",
      background: "#f1f2f4",
    },
    {
      art: "safety" as FeatureArt,
      title: "Banca internacional",
      description: "Asesoramiento para cuentas y operación bancaria internacional eficiente.",
      background: "#f5f3ee",
    },
  ],
  /** Text inside the small illustrations of the cards. */
  art: {
    records: {
      record: "Ficha fiscal",
      person: { name: "Equipo fiscal", detail: "Revisión anual", avatar: img("avatar-dr-patel.png") },
      notes: "Notas del caso",
    },
    language: { badge: "MX", quote: "“¿En qué país quieres operar primero?”", detail: "México · EE. UU. · España" },
    handoff: {
      person: { name: "Equipo corporativo", detail: "Constitución en Delaware", avatar: img("avatar-staff.png") },
      summary: "Expediente entregado",
      status: "En curso",
    },
    calls: {
      title: "Casos recientes",
      rows: [
        { name: "Holding MX–EE. UU. Estructura", status: "Diseñado", tone: "blue" as Tone, avatar: img("avatar-call-1.png") },
        { name: "Expansión a España Nueva operación", status: "En curso", tone: "blue" as Tone, avatar: img("avatar-call-2.png") },
        { name: "Reestructura fiscal Revisión", status: "Derivado", tone: "green" as Tone, avatar: img("avatar-call-3.png") },
      ],
    },
    rules: {
      /** 5 columns × 6 rows: "o" open, "-" taken, "x" cancelled. */
      slots: ["ooooo", "-oooo", "o-ooo", "oxooo", "ooo-o", "ooooo"],
      cancelled: "×",
      person: { name: "Cliente MX", detail: "Patrimonio familiar", avatar: img("avatar-staff.png") },
      badge: "+1 estructura activa",
    },
    safety: { quote: "“Necesito abrir cuentas para mi holding”", title: "Equipo de banca", detail: "Conectado ahora" },
  },
};

/* --------------------------------------------------------- Jurisdicciones */

export const integrations = {
  /** Anchor used by the footer link "/servicios#jurisdicciones". */
  id: "jurisdicciones",
  heading: {
    eyebrow: { label: "Jurisdicciones", icon: gridIcon, tone: "violet" as const },
    title: "Operamos en\n",
    titleMuted: "México, Estados Unidos y España",
    description: "Además, constituimos sociedades en otras jurisdicciones a través de nuestra red de aliados internacionales.",
  },
  /** Accessible name of the logo list. */
  listLabel: "Jurisdicciones y redes de aliados",
  /** Two rows: the first scrolls left, the second right. Editable list. */
  rows: [
    [
      { name: "México", category: "País de operación", color: "#272856" },
      { name: "Estados Unidos", category: "Presencia de la firma", color: "#272856" },
      { name: "España", category: "País de operación", color: "#d6d7ea" },
      { name: "América Latina", category: "Red de aliados", color: "#e6e7f4" },
      { name: "Europa", category: "Red de aliados", color: "#d6d7ea" },
      { name: "Otras jurisdicciones", category: "Constitución vía aliados", color: "#272856" },
    ],
    [
      { name: "Delaware", category: "Constitución en EE. UU.", color: "#272856" },
      { name: "Florida", category: "Constitución en EE. UU.", color: "#d6d7ea" },
      { name: "Texas", category: "Operación en EE. UU.", color: "#e6e7f4" },
      { name: "Madrid", category: "Expansión en España", color: "#d6d7ea" },
      { name: "Barcelona", category: "Expansión en España", color: "#272856" },
      { name: "Ciudad de México", category: "Operación en México", color: "#272856" },
    ],
  ],
  /** Pixels per second of the scrolling rows. */
  speed: 40,
};

/* ----------------------------------------------------------------- Setup */

export const setup = {
  heading: {
    eyebrow: { label: "Inicio", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "Así empieza tu caso\n",
    titleMuted: "en tres pasos",
  },
  steps: [
    {
      number: "01",
      when: "Día 1",
      title: "Agenda tu consulta",
      description: "Cuéntanos dónde operas hoy y hacia dónde quieres crecer: México, Estados Unidos, España u otra jurisdicción.",
    },
    {
      number: "02",
      when: "Semana 1",
      title: "Recibe tu diagnóstico",
      description: "Analizamos lo jurídico, fiscal, corporativo y patrimonial, y te presentamos la estructura recomendada.",
    },
    {
      number: "03",
      when: "En marcha",
      title: "Implementamos y acompañamos",
      description: "Constituimos, coordinamos la banca y damos seguimiento a tu operación internacional.",
    },
  ],
};

/* -------------------------------------------------------------- Channels */

/** Channel icons (48×48 tile, stroke paths on a 48 grid). */
export const channelIcons = {
  phone:
    "M17.75 15h4l2 5-2.5 1.5c1.2 2.5 3.1 4.5 5.5 5.7l1.5-2.4 5 1.7v4c0 1.3-1.1 2.5-2.5 2.5-8.8-.6-15.4-7.2-16-16 0-1.1 1.4-2 3-2Z",
  text: "M15 18c0-1.7 1.3-3 3-3h12c1.7 0 3 1.3 3 3v8c0 1.7-1.3 3-3 3h-8l-4 4v-4c-1.7 0-3-1.3-3-3v-8Z",
  web: "M24 15c5 0 9 4 9 9m-9-9c-5 0-9 4-9 9m9-9c-3 3-3 15 0 18m0-18c3 3 3 15 0 18m9-9c0 5-4 9-9 9m9 9H15m9 9c-5 0-9-4-9-9",
  fax: "M19 21v-6h10v6m-10 8h-3c-.6 0-1-.4-1-1v-6c0-.6.4-1 1-1h16c.6 0 1 .4 1 1v6c0 .6-.4 1-1 1h-3m-10-3h10v7H19v-7Z",
} as const;

export const channels = {
  heading: {
    eyebrow: { label: "Canales", icon: gridIcon, tone: "violet" as const },
    title: "Un equipo,\n",
    titleMuted: "todos los canales",
    description: "Trabajamos por llamada, videollamada, correo y gestión documental, con el mismo criterio en cada caso.",
  },
  items: [
    {
      icon: "phone" as keyof typeof channelIcons,
      title: "Llamada o videollamada",
      description: "Sesiones con el equipo legal-fiscal, estés donde estés.",
      background: "#d6d7ea",
    },
    {
      icon: "text" as keyof typeof channelIcons,
      title: "Mensajería",
      description: "Respuestas rápidas sobre el avance de tu caso.",
      background: "#d6d7ea",
    },
    {
      icon: "web" as keyof typeof channelIcons,
      title: "Portal del cliente",
      description: "Documentos y estatus de tu estructura en un solo lugar.",
      background: "#e6e7f4",
    },
    {
      icon: "fax" as keyof typeof channelIcons,
      title: "Gestión documental",
      description: "Contratos, actas y expedientes ordenados y firmados.",
      background: "#fbf6e4",
    },
  ],
};

/* ---------------------------------------------------------- Testimonials */

export const testimonials = {
  heading: {
    eyebrow: { label: "Resultados", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "Lo que valoran nuestros clientes",
  },
  items: [
    {
      quote: "“No solo constituyeron la sociedad: revisaron impuestos, banca y riesgos antes de recomendar la estructura.”",
      name: "Empresario cliente",
      role: "Operación MX–EE. UU. — nombre de ejemplo",
      avatar: img("testimonial-lena-ortiz.jpg"),
    },
    {
      quote: "“Por fin una sola firma ve lo fiscal y lo legal a la vez. La expansión a España quedó ordenada desde el día uno.”",
      name: "Inversionista cliente",
      role: "Expansión a España — nombre de ejemplo",
      avatar: img("testimonial-rosa-delgado.jpg"),
    },
    {
      quote: "“El holding quedó claro para todo el equipo. Sabemos qué va en cada país y por qué.”",
      name: "Directora de operaciones",
      role: "Holding internacional — nombre de ejemplo",
      avatar: img("testimonial-mark-ellison.jpg"),
    },
  ],
};

/* ------------------------------------------------------------------- FAQ */

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Servicios\n",
    titleMuted: "preguntas",
    description: "Qué hacemos, en qué países operamos y cómo se integra tu estructura.",
  },
  items: [
    {
      question: "¿Qué incluye el diagnóstico inicial?",
      answer: "Revisamos tu situación jurídica, fiscal, corporativa y patrimonial, y dónde operas hoy. Con eso diseñamos la estructura recomendada.",
    },
    {
      question: "¿Pueden constituir en Estados Unidos?",
      answer: "Sí. Constituimos sociedades en Estados Unidos y otras jurisdicciones, y coordinamos la operación posterior de cada entidad.",
    },
    {
      question: "¿En qué países operan?",
      answer: "Operamos en México, Estados Unidos y España, con presencia en Estados Unidos y una red de aliados para otras jurisdicciones.",
    },
    {
      question: "¿Asesoran en banca internacional?",
      answer: "Sí, como parte de la estructura: te acompañamos en la apertura y operación de cuentas internacionales para tu empresa o holding.",
    },
    {
      question: "¿Trabajan con clientes en varios países?",
      answer: "Sí. Muchos de nuestros clientes operan entre México, Estados Unidos y España; diseñamos la estructura pensando en esa operación conjunta.",
    },
    {
      question: "¿Cómo empiezo?",
      answer: "Agenda una consulta. Revisamos tu caso y definimos si necesitas una sola línea de servicio o la estructura completa.",
    },
  ],
};
