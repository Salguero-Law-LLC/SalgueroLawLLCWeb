/**
 * Partners page content (route "/partners") – Referral Partner Program.
 * ------------------------------------------------------------
 * Every text and table value on the Partners page lives here.
 * Edit the values; the components in src/components/pricing/ render them.
 * Icons are SVG path data on the grid noted next to each set.
 */
import type { FaqContent } from "@/components/sections/Faq.astro";
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";
import { shieldIcon } from "@/config/pages/enfoque";

/** Four squares on the 28×28 eyebrow grid. */
const gridIcon =
  "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z";

/** "Every plan includes" icons on a 48×48 tile (stroke only). */
const includedIcons = {
  document: "M31 20l-6-6h-8v20h14V20Zm-6-6v6h6m-11 6h8m-8 4h6",
  shield: "M20 24l3 3 5-6m-4-7 9 3.5V23c0 5.5-4 9.5-9 11-5-1.5-9-5.5-9-11v-5.5L24 14Z",
  sparkle: "M24 14l2 8 8 2-8 2-2 8-2-8-8-2 8-2 2-8Z",
  wave: "M18 20v8m4-12v16m4-13v10m4-7v4",
  handoff: "M14 20h14c3.3 0 6 2.7 6 6s-2.7 6-6 6h-6m-4-8-4-4 4-4",
  chart: "M14 32h20m-17 0v-9m6 9V16m6 16v-7",
  tag: "M19 19h.1M14 16v7l11 11 9-9-11-11h-7l-2 2Z",
  cancel: "M20.5 20.5l7 7m0-7-7 7M24 14c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10Z",
} as const;

export const meta = {
  title: "Partners",
  description: "Referral Partner Program: ofrece nuestras soluciones a tus clientes y recibe una comisión del 5 % por cada servicio efectivamente contratado y pagado.",
};

export const hero = {
  title: "Referral Partner\nProgram",
  description: "Ofrece nuestras soluciones de consultoría a tus clientes o contactos empresariales y recibe una comisión del 5 % por cada servicio elegible efectivamente contratado y pagado.",
  cta: { label: "Aplicar al programa", href: siteConfig.cta.href },
  /** Background photo (src/assets/images). */
  image: "/images/pricing/hero.png",
};

export type Plan = {
  name: string;
  /** Shown big. Prices starting with a currency sign count up when they scroll into view. */
  price: string;
  period?: string;
  description: string;
  badge?: string;
  /** The highlighted (dark) plan. */
  featured?: boolean;
  cta: { label: string; href: string };
  features: string[];
};

export const plans = {
  eyebrow: { label: "Cómo funciona", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "Recomiendas,\n",
  titleMuted: "nosotros ejecutamos",
  description: "Tres pasos y nada más. Tú aportas la relación; Salguero Law aporta todo el trabajo técnico.",
  items: [
    {
      name: "1 · Recomiendas",
      price: "Paso I",
      period: "tu parte",
      description: "Presentas a tus clientes o contactos empresariales que necesitan asesoría internacional.",
      cta: { label: "Aplicar al programa", href: siteConfig.cta.href },
      features: ["Identificas al cliente ideal", "Nos conectas con su necesidad", "Sin asumir trabajo operativo"],
    },
    {
      name: "2 · Ejecutamos",
      price: "Paso II",
      period: "nuestra parte",
      description: "Nos encargamos del asesoramiento técnico, la negociación, la contratación y la ejecución.",
      cta: { label: "Aplicar al programa", href: siteConfig.cta.href },
      features: ["Asesoramiento técnico completo", "Negociación y contratación", "Ejecución del servicio contratado"],
    },
    {
      name: "3 · Cobras",
      price: "5 %",
      period: "comisión",
      badge: "Para ti",
      featured: true,
      description: "Recibes una comisión del 5 % por cada servicio elegible efectivamente contratado y pagado.",
      cta: { label: "Aplicar al programa", href: siteConfig.cta.href },
      features: [
        "Todos los servicios de la firma",
        "5 % por servicio contratado y pagado",
        "Sin responsabilidades operativas",
      ],
    },
  ] satisfies Plan[],
};

/** A table cell: true = included (tick), false = not included (dash), text = shown as is. */
export type CompareValue = boolean | string;

export const compare = {
  eyebrow: { label: "Responsabilidades", icon: gridIcon, tone: "violet" as const },
  title: "Quién hace qué",
  intro: { title: "Roles", text: "Claridad total: qué asume cada quien en el programa." },
  /** Column headers. `featured` gets the navy column and the primary button. */
  plans: [
    { name: "Partner", price: "5 %", note: "comisión por referido pagado", cta: { label: "Aplicar", href: siteConfig.cta.href } },
    {
      name: "Salguero Law",
      price: "Ejecución",
      note: "asesoría, negociación y entrega",
      badge: "A cargo de la firma",
      featured: true,
      cta: { label: "Aplicar", href: siteConfig.cta.href },
    },
    { name: "Cliente final", price: "Contrata", note: "el servicio que necesita", cta: { label: "Aplicar", href: siteConfig.cta.href } },
  ],
  /** Screen-reader text for ticks and dashes. */
  labels: { included: "A cargo de esta parte", notIncluded: "No aplica" },
  groups: [
    {
      title: "Responsabilidades",
      rows: [
        { label: "Presentar al cliente o contacto", values: ["Partner", "Recibe la referencia", "Es presentado"] },
        { label: "Asesoramiento técnico", values: [false, true, "Participa"] },
        { label: "Negociación y contratación", values: [false, true, "Contrata"] },
        { label: "Ejecución del servicio", values: [false, true, "Recibe entregables"] },
      ],
    },
    {
      title: "Beneficios y condiciones",
      rows: [
        { label: "Comisión del programa", values: ["5 % por servicio pagado", false, false] },
        { label: "Servicios elegibles", values: ["Todos los servicios", "Todos", "Los que contrate"] },
        { label: "Responsabilidad operativa", values: ["Ninguna", "De la firma", "—"] },
        { label: "Países de operación", values: ["MX · EE. UU. · ES", "MX · EE. UU. · ES", "MX · EE. UU. · ES"] },
      ],
    },
  ] satisfies { title: string; rows: { label: string; values: CompareValue[] }[] }[],
};

export const included = {
  eyebrow: { label: "Beneficios", icon: shieldIcon, tone: "mint" as const },
  title: "El programa incluye",
  description: "Pensado para que recomendar sea simple: tú refieres, la firma ejecuta.",
  items: [
    { title: "Comisión del 5 %", text: "Por cada servicio elegible efectivamente contratado y pagado resultado de tu recomendación.", icon: includedIcons.tag, tone: "sky" as const },
    { title: "Todos los servicios elegibles", text: "Fiscalidad, internacionalización, sociedades, holdings, patrimonio y banca internacional.", icon: includedIcons.sparkle, tone: "violet" as const },
    { title: "Cero responsabilidad operativa", text: "No asumes responsabilidades operativas en ningún servicio referido.", icon: includedIcons.shield, tone: "mint" as const },
    { title: "Asesoramiento técnico", text: "Nuestro equipo asesora al cliente de principio a fin.", icon: includedIcons.document, tone: "lime" as const },
    { title: "Negociación y contratación", text: "Nos encargamos de negociar y contratar cada servicio referido.", icon: includedIcons.handoff, tone: "violet" as const },
    { title: "Ejecución completa", text: "La firma ejecuta el servicio contratado hasta su entrega.", icon: includedIcons.chart, tone: "mint" as const },
    { title: "Confidencialidad", text: "La información del cliente y del referido se maneja con reserva.", icon: includedIcons.wave, tone: "lime" as const },
    { title: "Aplicación simple", text: "Completa el formulario de consulta y cuéntanos que quieres ser partner.", icon: includedIcons.cancel, tone: "sky" as const },
  ],
};

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Partners\npreguntas",
    description: "Comisión, servicios elegibles y cómo aplicar al programa.",
  },
  items: [
    { question: "¿Cuánto puedo ganar como partner?", answer: "Una comisión del 5 % por cada servicio elegible efectivamente contratado y pagado como resultado de tu recomendación." },
    {
      question: "¿Qué servicios son elegibles?",
      answer: "Todos los servicios de la firma: planificación fiscal internacional, internacionalización empresarial, constitución de sociedades, estructuras corporativas y holdings, estructuración patrimonial y banca internacional.",
    },
    { question: "¿Tengo que ejecutar el servicio?", answer: "No. Salguero Law se encarga del asesoramiento técnico, la negociación, la contratación y la ejecución, sin que asumas responsabilidades operativas." },
    {
      question: "¿A qué clientes puedo referir?",
      answer: "A tus propios clientes o contactos empresariales que busquen internacionalizar su negocio, optimizar su carga tributaria o estructurar operaciones en México, Estados Unidos o España.",
    },
    { question: "¿Cómo aplico al programa?", answer: "Completa el formulario de consulta indicando que quieres sumarte al Referral Partner Program. Te responderemos en un día hábil." },
  ],
};
