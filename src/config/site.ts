/**
 * Site-wide settings.
 * ------------------------------------------------------------
 * Edit this file to rebrand the site: name, URL, navigation,
 * footer links, social profiles and the main call to action.
 * Page text lives in src/config/pages/*.ts.
 */

export type NavLink = {
  label: string;
  href: string;
};

export type FooterColumn = { title: string; links: NavLink[] };

const year = new Date().getFullYear();
const name = "Salguero Law";
const legalName = "Salguero Law LLC";

export const siteConfig = {
  name,
  legalName,
  /** Public URL – set `site` in astro.config.mjs (or the SITE_URL env var). */
  url: (import.meta.env.SITE ?? "https://www.salguerolaw.com").replace(/\/$/, ""),
  /** Default title for the home page and pages without their own title. */
  title: "Salguero Law — Fiscalidad, estructuración y expansión internacional",
  description:
    "Firma con presencia en Estados Unidos que asesora a empresarios, inversionistas y profesionales en planificación fiscal internacional, constitución de sociedades, estructuras corporativas y banca internacional.",
  email: "contacto@salguerolaw.com",
  locale: "es_US",

  /** Main call to action, used in the header and mobile menu. */
  cta: { label: "Agendar consulta", href: "/consulta" },

  /** Secondary call to action (hero, about, closing CTA band). */
  liveDemo: { label: "Programa de Partners", href: "/partners" },

  nav: {
    /** Header links. */
    main: [
      { label: "Servicios", href: "/servicios" },
      { label: "Enfoque", href: "/enfoque" },
      { label: "Partners", href: "/partners" },
      { label: "Nosotros", href: "/nosotros" },
      { label: "Perspectivas", href: "/blog" },
    ],
    /** Links in the "Páginas" dropdown – every page of the site. */
    pages: [
      { label: "Inicio", href: "/" },
      { label: "Servicios", href: "/servicios" },
      { label: "Enfoque", href: "/enfoque" },
      { label: "Partners", href: "/partners" },
      { label: "Nosotros", href: "/nosotros" },
      { label: "Perspectivas", href: "/blog" },
      { label: "Artículo destacado", href: "/blog/how-a-dermatology-clinic-stopped-losing-monday-mornings" },
      { label: "Agendar consulta", href: "/consulta" },
      { label: "Política de privacidad", href: "/privacy-policy" },
      { label: "Términos de servicio", href: "/terms-of-service" },
      { label: "404", href: "/404" },
    ],
    /** Label of the dropdown button in the header. */
    pagesLabel: "Páginas",
  },

  footer: {
    columns: [
      {
        title: "Servicios",
        links: [
          { label: "Planificación fiscal", href: "/servicios" },
          { label: "Internacionalización", href: "/servicios" },
          { label: "Constitución de sociedades", href: "/servicios" },
          { label: "Holdings y estructuras", href: "/servicios" },
          { label: "Banca internacional", href: "/servicios" },
        ],
      },
      {
        title: "Firma",
        links: [
          { label: "Nosotros", href: "/nosotros" },
          { label: "Enfoque", href: "/enfoque" },
          { label: "Proceso de trabajo", href: "/servicios#proceso" },
          { label: "Agendar consulta", href: "/consulta" },
        ],
      },
      {
        title: "Partners",
        links: [
          { label: "Referral Partner Program", href: "/partners" },
          { label: "Cómo funciona", href: "/partners" },
          { label: "Comisión del 5 %", href: "/partners" },
          { label: "Aplicar al programa", href: "/consulta" },
        ],
      },
      {
        title: "Recursos",
        links: [
          { label: "Perspectivas", href: "/blog" },
          { label: "Jurisdicciones", href: "/servicios#jurisdicciones" },
          { label: "Preguntas frecuentes", href: "/servicios" },
          { label: "Contacto", href: "/consulta" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Política de privacidad", href: "/privacy-policy" },
          { label: "Términos de servicio", href: "/terms-of-service" },
          { label: "Tus derechos y opciones", href: "/privacy-policy#your-rights-and-choices" },
        ],
      },
    ] satisfies FooterColumn[],
    copyright: `© ${year} ${legalName}`,
  },

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X (Twitter)", href: "https://x.com/" },
  ] satisfies NavLink[],
} as const;

export type SiteConfig = typeof siteConfig;
