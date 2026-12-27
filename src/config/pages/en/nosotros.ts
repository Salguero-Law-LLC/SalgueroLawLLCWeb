/**
 * Nosotros page content (route "/en/nosotros").
 * ------------------------------------------------------------
 * Every text, number and image on the Nosotros page lives here.
 * Edit the values; the components in src/components/about/ render them.
 * The "Insights" cards are the newest blog posts (src/content/blog).
 * Milestone years are placeholders – replace with the firm's real history.
 */
import { getSite } from "@/i18n/site";
import { eyebrowIcons } from "@/config/pages/shared";

const siteConfig = getSite("en");

export const meta = {
  title: "About",
  description:
    "Salguero Law LLC: a US-based firm focused on strategic solutions for entrepreneurs, investors and professionals operating between Mexico, the United States and Spain.",
};

export const hero = {
  /** Two-tone heading: first part grey, second part dark (each part on its own line on wide screens). */
  titleMuted: "Comprehensive advice",
  title: "for businesses without borders",
  description:
    "A US-based firm that helps entrepreneurs, investors and professionals internationalize their businesses, optimize their tax burden and structure their operations efficiently.",
  primary: { label: "Book a consultation", href: siteConfig.cta.href },
  /** Secondary button: the Referral Partner Program (src/i18n/site.ts). */
  secondary: siteConfig.liveDemo,
};

export const story = {
  eyebrow: { label: "Our firm", icon: eyebrowIcons.question, tone: "lime" as const },
  paragraphs: [
    "Salguero Law LLC was founded on a simple conviction: crossing borders takes more than a registered company. It takes an understanding of how legal, tax, corporate and wealth matters interact in every country where you operate.",
    "That is why we don't stop at forming companies abroad. We analyze each client's situation in full to design personalized, efficient solutions aligned with international regulations.",
  ],
  /** Last paragraph, shown darker and bolder. */
  highlight: "Today we operate in Mexico, the United States and Spain, and we continue to expand our network of commercial partners internationally.",
  /** Two photos under the text (wide one first). Paths in src/assets/images. */
  photos: [
    { src: "/images/about/reunion_de_empresarios_salguero_law_llc.jpg", alt: "Advisors reviewing documents for an international case" },
    { src: "/images/about/Cliente_satisfecho_salguero_law_llc.jpeg", alt: "Working meeting with a business-owner client" },
  ],
};

/** Value card icons: stroke paths on a 48×48 grid, drawn on a coloured tile. */
export const values = {
  eyebrow: { label: "Our principles", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "Four rules that ",
  titleMuted: "guide us",
  items: [
    {
      title: "Comprehensive analysis",
      text: "Every recommendation comes from reviewing the legal, tax, corporate and wealth aspects.",
      tile: "#d6d7ea",
      icon: "M24 33c-6-4-10-7.5-10-12 0-3.3 2.5-6 5.5-6 2 0 3.5 1 4.5 2.6 1-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.7 5.5 6 0 4.5-4 8-10 12Z",
    },
    {
      title: "Tailored solutions",
      text: "No off-the-shelf structures: every case is designed around its operations and its countries.",
      tile: "#d6d7ea",
      icon: "M14 33c0-4 3-7 7-7s7 3 7 7m0-17.7c1.8.5 3 2 3 3.7s-1.2 3.2-3 3.7m2 3.6c2.4.9 4 3.4 4 6.7M21 23a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    },
    {
      title: "Confidentiality",
      text: "Every client's information is handled confidentially at all stages.",
      tile: "#e6e7f4",
      icon: "m20 24 3 3 5-6m-4-7 9 3.5V23c0 5.5-4 9.5-9 11-5-1.5-9-5.5-9-11v-5.5l9-3.5Z",
    },
    {
      title: "Clarity above all",
      text: "We explain every structure in plain language, with no unnecessary fine print.",
      tile: "#fbf6e4",
      icon: "M14 17.5c0-1.7 1.3-3 3-3h14c1.7 0 3 1.3 3 3v9c0 1.7-1.3 3-3 3h-9l-5 4v-4c-1.7 0-3-1.3-3-3v-9Z",
    },
  ],
};

export const history = {
  eyebrow: { label: "Our journey", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "Firm milestones",
  description: "From our first international cases to an operation spanning three countries.",
  /** Card shown in the centre when the page loads (0 = first). */
  start: 2,
  /** Seconds between automatic steps (0 turns autoplay off). */
  autoplay: 3,
  labels: {
    region: "Firm milestones",
    prev: "Previous milestone",
    next: "Next milestone",
  },
  /** `progress` = how much of the bar is filled (0–1). */
  milestones: [
    {
      year: "2023",
      title: "The starting point",
      text: "We saw too many companies form abroad without any prior tax or wealth analysis.",
      progress: 1 / 7,
    },
    {
      year: "2024",
      title: "Salguero Law is founded",
      text: "We founded the firm in the United States with a comprehensive approach: legal, tax, corporate and wealth.",
      progress: 2 / 7,
    },
    {
      year: "2024",
      title: "First MX–US structures",
      text: "We designed the first structures for companies operating between Mexico and the United States.",
      progress: 3 / 7,
    },
    {
      year: "2025",
      title: "A bridge to Spain",
      text: "We added Spain to our operations and advised clients on expanding into Europe.",
      progress: 4 / 7,
    },
    {
      year: "2025",
      title: "International banking",
      text: "We incorporated international banking advice into every structure we design.",
      progress: 5 / 7,
    },
    {
      year: "2026",
      title: "Referral Partner Program",
      text: "We launched our partner program: recommend our services and receive 5% for each service paid.",
      progress: 6 / 7,
    },
    {
      year: "2026",
      title: "International partner network",
      text: "We expanded our network of commercial partners to form and operate in more jurisdictions.",
      progress: 1,
    },
  ],
};

/** Audience names shown as coloured tiles (sample names – replace with your customers). */
export const trustedBy = {
  eyebrow: { label: "Who we work with", icon: eyebrowIcons.s, tone: "sky" as const },
  /** `dark` = navy text for the darker navy tiles. */
  clinics: [
    { name: "Entrepreneurs", bg: "#fbf6e4" },
    { name: "Investors", bg: "#f7f3e8" },
    { name: "Professionals", bg: "#e6e7f4" },
    { name: "Family offices", bg: "#d6d7ea" },
    { name: "Startups", bg: "#b4b6dd", dark: true },
    { name: "Family holdings", bg: "#fbf6e4" },
    { name: "Executives", bg: "#b4b6dd", dark: true },
    { name: "Founders", bg: "#d6d7ea" },
    { name: "Consultants", bg: "#d6d7ea" },
    { name: "Wealth advisors", bg: "#ffffff" },
    { name: "International operators", bg: "#f1f2f4" },
    { name: "Growing companies", bg: "#e6e7f4" },
  ],
};

export const press = {
  eyebrow: { label: "Insights", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "Salguero Law in the news",
  viewAll: { label: "View all", href: "/en/blog" },
  /** Posts per page and the most pages shown in the pagination. */
  perPage: 3,
  maxPages: 5,
  labels: { pagination: "News pages", page: "Page" },
};
