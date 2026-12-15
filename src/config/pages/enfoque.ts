/**
 * Enfoque page content (route "/enfoque").
 * ------------------------------------------------------------
 * Every text, number and image on the Enfoque page lives here.
 * Edit the values; the components in src/components/security/ render them.
 */
import type { FaqContent } from "@/components/sections/Faq.astro";
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";

/** Shield + tick on the 28×28 eyebrow grid. */
export const shieldIcon =
  "M11.786 13.959l1.64 1.64 2.952-3.116M14 8.055l5.33 2.05v3.69c0 3.116-2.296 5.248-5.33 6.15-3.034-.902-5.33-3.034-5.33-6.15v-3.69L14 8.055Z";

export const meta = {
  title: "Enfoque",
  description:
    "Analizamos integralmente tu situación jurídica, fiscal, corporativa y patrimonial para diseñar soluciones personalizadas, eficientes y alineadas con la normativa internacional.",
};

export const hero = {
  title: "Mucho más que\nconstituir sociedades",
  description: "No nos limitamos a constituir sociedades en el extranjero: analizamos integralmente cada caso para diseñar la estructura correcta desde el inicio.",
  cta: { label: "Agendar consulta", href: siteConfig.cta.href },
  /** Background photo (src/assets/images). */
  image: "/images/security/hero.png",
};

export const standards = {
  /** Anchor used by the footer ("Estándares" → /enfoque#estandares). */
  id: "estandares",
  eyebrow: { label: "Áreas de análisis", icon: shieldIcon, tone: "mint" as const },
  title: "Cuatro miradas,\n",
  titleMuted: "una sola estructura",
  items: [
    { title: "Jurídico", text: "Contratos, obligaciones y riesgos" },
    { title: "Fiscal", text: "Carga tributaria eficiente y legal" },
    { title: "Corporativo", text: "Sociedades, filiales y holdings" },
    { title: "Patrimonial", text: "Protección de activos personales" },
    { title: "Internacional", text: "Normativa y tratados por país" },
  ],
};

/** Status colours used in the privacy cards. */
export type StatusTone = "ink" | "blue" | "red";

export const privacy = {
  eyebrow: { label: "Nuestro método", icon: shieldIcon, tone: "white" as const },
  title: "Análisis integral en cada caso. ",
  titleAccent: "Cuatro áreas, una solución.",
  tabsLabel: "Las cuatro áreas que analiza Salguero Law",
  cta: { label: "Agendar consulta", href: siteConfig.cta.href },
  steps: [
    {
      tab: "Jurídico",
      title: "Respaldo legal\ndesde el primer paso",
      text: "Revisamos contratos, estatutos y obligaciones en cada país donde operas, para que la estructura nazca sobre bases sólidas.",
      card: {
        title: "Revisión jurídica",
        number: "",
        rows: [
          { label: "Contratos y estatutos", status: "Revisado", tone: "ink" as StatusTone },
          { label: "Obligaciones por país", status: "Revisado", tone: "ink" as StatusTone },
          { label: "Riesgos legales", status: "Mapeados", tone: "ink" as StatusTone },
        ],
      },
    },
    {
      tab: "Fiscal",
      title: "Carga tributaria\nbajo control",
      text: "Analizamos impuestos y tratados aplicables en México, Estados Unidos y España para optimizar tu carga dentro de la ley.",
      card: {
        title: "Revisión fiscal",
        number: "02",
        rows: [
          { label: "México · Operación local", status: "Analizado", tone: "blue" as StatusTone },
          { label: "EE. UU. · Estructura", status: "Analizado", tone: "blue" as StatusTone },
          { label: "España · Expansión", status: "En revisión", tone: "red" as StatusTone },
        ],
      },
    },
    {
      tab: "Corporativo",
      title: "La estructura\nque tu negocio necesita",
      text: "Holdings, filiales y sociedades ordenadas según tus socios, tu operación y tus planes de crecimiento internacional.",
      card: {
        title: "Estructura corporativa",
        number: "03",
        rows: [
          { label: "Holding internacional", status: "Diseñado", tone: "blue" as StatusTone },
          { label: "Filiales por país", status: "Diseñado", tone: "blue" as StatusTone },
          { label: "Gobierno corporativo", status: "Definido", tone: "blue" as StatusTone },
        ],
      },
    },
    {
      tab: "Patrimonial",
      title: "Tu patrimonio,\nprotegido",
      text: "Estructuramos activos personales y familiares para protegerlos de los riesgos propios de operar en varios países.",
      card: {
        title: "Protección patrimonial",
        number: "04",
        rows: [
          { label: "Activos personales", status: "Protegidos", tone: "ink" as StatusTone },
          { label: "Patrimonio familiar", status: "Estructurado", tone: "ink" as StatusTone },
          { label: "Plan de continuidad", status: "Listo", tone: "ink" as StatusTone },
        ],
      },
    },
  ],
  note: "Diagnóstico primero. Estructura después, nunca al revés.",
  stats: [
    { value: "4", label: "Áreas analizadas\nen cada caso" },
    { value: "100%", label: "De los casos parten de\nun diagnóstico integral" },
    { value: "MX·US·ES", label: "México, EE. UU. y España\nbajo una misma mirada" },
  ],
};

export const compliance = {
  /** Anchor used by the footer ("Compromisos" → /enfoque#compromisos). */
  id: "compromisos",
  eyebrow: { label: "Compromisos", icon: shieldIcon, tone: "mint" as const },
  title: "Así trabajamos\n",
  titleMuted: "cada caso",
  description: "Lo que puedes esperar de Salguero Law desde la primera consulta hasta el seguimiento de tu estructura.",
  items: [
    { title: "Diagnóstico antes de actuar", text: "Ninguna estructura se propone sin revisar lo jurídico, fiscal, corporativo y patrimonial." },
    { title: "Soluciones a medida", text: "Cada cliente recibe una solución personalizada según su operación y sus países." },
    { title: "Alineado con la normativa", text: "Diseñamos estructuras eficientes y compatibles con la normativa internacional vigente." },
    { title: "Equipo multidisciplinario", text: "Abogados y asesores fiscales coordinados en un mismo caso." },
    { title: "Confidencialidad", text: "Tu información se maneja de forma reservada en todas las etapas." },
    { title: "Acompañamiento continuo", text: "Damos seguimiento a tu estructura y a los cambios normativos que la afecten." },
  ],
};

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Enfoque\n",
    titleMuted: "preguntas",
    description: "Lo esencial de nuestro método antes de agendar tu consulta.",
  },
  items: [
    {
      question: "¿En qué se diferencia su enfoque?",
      answer: "No nos limitamos a constituir sociedades en el extranjero. Analizamos integralmente tu situación jurídica, fiscal, corporativa y patrimonial antes de diseñar cualquier estructura.",
    },
    {
      question: "¿Las soluciones son personalizadas?",
      answer: "Sí. Cada estructura se diseña según tu operación, tus países actuales y de destino —México, Estados Unidos, España u otros— y tus objetivos patrimoniales.",
    },
    {
      question: "¿Trabajan con normativa internacional?",
      answer: "Sí. Las estructuras se diseñan alineadas con la normativa internacional vigente y con el asesoramiento de nuestra red de aliados cuando aplica.",
    },
    {
      question: "¿Qué pasa después del diagnóstico?",
      answer: "Presentamos la estructura recomendada y, si decides avanzar, la implementamos: constitución, banca internacional y seguimiento.",
    },
    {
      question: "¿Cómo protegen mi información?",
      answer: "Cada caso se maneja con confidencialidad. Tu información solo se utiliza para analizar y diseñar tu estructura.",
    },
  ],
};
