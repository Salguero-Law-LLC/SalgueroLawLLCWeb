/**
 * Nosotros page content (route "/nosotros").
 * ------------------------------------------------------------
 * Every text, number and image on the Nosotros page lives here.
 * Edit the values; the components in src/components/about/ render them.
 * The "Perspectivas" cards are the newest blog posts (src/content/blog).
 * Milestone years are placeholders – replace with the firm's real history.
 */
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";

export const meta = {
  title: "Nosotros",
  description:
    "Salguero Law LLC: firma con presencia en Estados Unidos enfocada en soluciones estratégicas para empresarios, inversionistas y profesionales que operan entre México, Estados Unidos y España.",
};

export const hero = {
  /** Two-tone heading: first part grey, second part dark (each part on its own line on wide screens). */
  titleMuted: "Asesoría integral",
  title: "para negocios sin fronteras",
  description:
    "Firma con presencia en Estados Unidos que ayuda a empresarios, inversionistas y profesionales a internacionalizar sus negocios, optimizar su carga tributaria y estructurar eficientemente sus operaciones.",
  primary: { label: "Agendar consulta", href: siteConfig.cta.href },
  /** Secondary button: the Referral Partner Program (src/config/site.ts). */
  secondary: siteConfig.liveDemo,
};

export const story = {
  eyebrow: { label: "Nuestra firma", icon: eyebrowIcons.question, tone: "lime" as const },
  paragraphs: [
    "Salguero Law LLC nació con una convicción simple: cruzar fronteras exige más que una sociedad registrada. Exige entender cómo interactúan lo jurídico, lo fiscal, lo corporativo y lo patrimonial en cada país donde operas.",
    "Por eso no nos limitamos a constituir sociedades en el extranjero. Analizamos integralmente la situación de cada cliente para diseñar soluciones personalizadas, eficientes y alineadas con la normativa internacional.",
  ],
  /** Last paragraph, shown darker and bolder. */
  highlight: "Hoy operamos en México, Estados Unidos y España, y ampliamos nuestra red de aliados comerciales a nivel internacional.",
  /** Two photos under the text (wide one first). Paths in src/assets/images. */
  photos: [
    { src: "/images/about/reunion_de_empresarios_salguero_law_llc.jpg", alt: "Asesores revisando documentos de un caso internacional" },
    { src: "/images/about/Cliente_satisfecho_salguero_law_llc.jpeg", alt: "Reunión de trabajo con un cliente empresario" },
  ],
};

/** Value card icons: stroke paths on a 48×48 grid, drawn on a coloured tile. */
export const values = {
  eyebrow: { label: "Nuestros principios", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "Cuatro reglas que ",
  titleMuted: "nos guían",
  items: [
    {
      title: "Análisis integral",
      text: "Cada recomendación nace de revisar lo jurídico, fiscal, corporativo y patrimonial.",
      tile: "#d6d7ea",
      icon: "M24 33c-6-4-10-7.5-10-12 0-3.3 2.5-6 5.5-6 2 0 3.5 1 4.5 2.6 1-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.7 5.5 6 0 4.5-4 8-10 12Z",
    },
    {
      title: "Soluciones a medida",
      text: "Sin estructuras de molde: cada caso se diseña según su operación y sus países.",
      tile: "#d6d7ea",
      icon: "M14 33c0-4 3-7 7-7s7 3 7 7m0-17.7c1.8.5 3 2 3 3.7s-1.2 3.2-3 3.7m2 3.6c2.4.9 4 3.4 4 6.7M21 23a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    },
    {
      title: "Confidencialidad",
      text: "La información de cada cliente se maneja con reserva en todas las etapas.",
      tile: "#e6e7f4",
      icon: "m20 24 3 3 5-6m-4-7 9 3.5V23c0 5.5-4 9.5-9 11-5-1.5-9-5.5-9-11v-5.5l9-3.5Z",
    },
    {
      title: "Claridad ante todo",
      text: "Explicamos cada estructura en lenguaje claro, sin letra pequeña innecesaria.",
      tile: "#fbf6e4",
      icon: "M14 17.5c0-1.7 1.3-3 3-3h14c1.7 0 3 1.3 3 3v9c0 1.7-1.3 3-3 3h-9l-5 4v-4c-1.7 0-3-1.3-3-3v-9Z",
    },
  ],
};

export const history = {
  eyebrow: { label: "Nuestra trayectoria", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "Hitos de la firma",
  description: "De los primeros casos internacionales a una operación entre tres países.",
  /** Card shown in the centre when the page loads (0 = first). */
  start: 2,
  /** Seconds between automatic steps (0 turns autoplay off). */
  autoplay: 3,
  labels: {
    region: "Hitos de la firma",
    prev: "Hito anterior",
    next: "Hito siguiente",
  },
  /** `progress` = how much of the bar is filled (0–1). */
  milestones: [
    {
      year: "2023",
      title: "El punto de partida",
      text: "Vimos a demasiadas empresas constituir en el extranjero sin un análisis fiscal ni patrimonial previo.",
      progress: 1 / 7,
    },
    {
      year: "2024",
      title: "Se funda Salguero Law",
      text: "Creamos la firma en Estados Unidos con un enfoque integral: jurídico, fiscal, corporativo y patrimonial.",
      progress: 2 / 7,
    },
    {
      year: "2024",
      title: "Primeras estructuras MX–EE. UU.",
      text: "Diseñamos las primeras estructuras para empresas que operan entre México y Estados Unidos.",
      progress: 3 / 7,
    },
    {
      year: "2025",
      title: "Puente hacia España",
      text: "Sumamos España a la operación y asesoramos la expansión de clientes hacia Europa.",
      progress: 4 / 7,
    },
    {
      year: "2025",
      title: "Banca internacional",
      text: "Incorporamos el asesoramiento en banca internacional dentro de cada estructura diseñada.",
      progress: 5 / 7,
    },
    {
      year: "2026",
      title: "Referral Partner Program",
      text: "Lanzamos el programa de aliados: recomienda nuestros servicios y recibe el 5 % por servicio pagado.",
      progress: 6 / 7,
    },
    {
      year: "2026",
      title: "Red internacional de aliados",
      text: "Ampliamos la red de aliados comerciales para constituir y operar en más jurisdicciones.",
      progress: 1,
    },
  ],
};

/** Audience names shown as coloured tiles (sample names – replace with your customers). */
export const trustedBy = {
  eyebrow: { label: "Con quién trabajamos", icon: eyebrowIcons.s, tone: "sky" as const },
  /** `dark` = navy text for the darker navy tiles. */
  clinics: [
    { name: "Empresarios", bg: "#fbf6e4" },
    { name: "Inversionistas", bg: "#f7f3e8" },
    { name: "Profesionales", bg: "#e6e7f4" },
    { name: "Family offices", bg: "#d6d7ea" },
    { name: "Startups", bg: "#b4b6dd", dark: true },
    { name: "Holdings familiares", bg: "#fbf6e4" },
    { name: "Directivos", bg: "#b4b6dd", dark: true },
    { name: "Fundadores", bg: "#d6d7ea" },
    { name: "Consultores", bg: "#d6d7ea" },
    { name: "Asesores patrimoniales", bg: "#ffffff" },
    { name: "Operadores internacionales", bg: "#f1f2f4" },
    { name: "Empresas en expansión", bg: "#e6e7f4" },
  ],
};

export const press = {
  eyebrow: { label: "Perspectivas", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "Salguero Law en las noticias",
  viewAll: { label: "Ver todo", href: "/blog" },
  /** Posts per page and the most pages shown in the pagination. */
  perPage: 3,
  maxPages: 5,
  labels: { pagination: "Páginas de noticias", page: "Página" },
};
