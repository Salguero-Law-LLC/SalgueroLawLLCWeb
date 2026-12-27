/**
 * Partners page content (route "/en/partners") – Referral Partner Program.
 * ------------------------------------------------------------
 * Every text and table value on the Partners page lives here.
 * Edit the values; the components in src/components/pricing/ render them.
 * Icons are SVG path data on the grid noted next to each set.
 */
import type { FaqContent } from "@/components/sections/Faq.astro";
import { getSite } from "@/i18n/site";
import { eyebrowIcons, gridIcon, includedIcons, shieldIcon } from "@/config/pages/shared";
import type { CompareValue, Plan } from "@/config/pages/types";

const siteConfig = getSite("en");

export const meta = {
  title: "Partners",
  description: "Referral Partner Program: offer our solutions to your clients and receive a 5% commission on every service actually engaged and paid for.",
};

export const hero = {
  title: "Referral Partner\nProgram",
  description: "Offer our consulting solutions to your clients or business contacts and receive a 5% commission on every eligible service actually engaged and paid for.",
  cta: { label: "Apply to the program", href: siteConfig.cta.href },
  /** Background photo (src/assets/images). */
  image: "/images/pricing/hero.png",
};

export const plans = {
  eyebrow: { label: "How it works", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "You recommend,\n",
  titleMuted: "we deliver",
  description: "Three steps and nothing more. You bring the relationship; Salguero Law brings all the technical work.",
  items: [
    {
      name: "1 · You recommend",
      price: "Step I",
      period: "your part",
      description: "You introduce your clients or business contacts who need international advice.",
      cta: { label: "Apply to the program", href: siteConfig.cta.href },
      features: ["You identify the ideal client", "You connect us with their need", "No operational work required"],
    },
    {
      name: "2 · We deliver",
      price: "Step II",
      period: "our part",
      description: "We handle the technical advice, negotiation, engagement and execution.",
      cta: { label: "Apply to the program", href: siteConfig.cta.href },
      features: ["Full technical advice", "Negotiation and engagement", "Execution of the engaged service"],
    },
    {
      name: "3 · You earn",
      price: "5%",
      period: "commission",
      badge: "For you",
      featured: true,
      description: "You receive a 5% commission on every eligible service actually engaged and paid for.",
      cta: { label: "Apply to the program", href: siteConfig.cta.href },
      features: [
        "All firm services",
        "5% per service engaged and paid for",
        "No operational responsibilities",
      ],
    },
  ] satisfies Plan[],
};

export const compare = {
  eyebrow: { label: "Responsibilities", icon: gridIcon, tone: "violet" as const },
  title: "Who does what",
  intro: { title: "Roles", text: "Total clarity: what each party takes on in the program." },
  /** Column headers. `featured` gets the navy column and the primary button. */
  plans: [
    { name: "Partner", price: "5%", note: "commission per paid referral", cta: { label: "Apply", href: siteConfig.cta.href } },
    {
      name: "Salguero Law",
      price: "Execution",
      note: "advice, negotiation and delivery",
      badge: "Handled by the firm",
      featured: true,
      cta: { label: "Apply", href: siteConfig.cta.href },
    },
    { name: "End client", price: "Engages", note: "the service they need", cta: { label: "Apply", href: siteConfig.cta.href } },
  ],
  /** Screen-reader text for ticks and dashes. */
  labels: { included: "Handled by this party", notIncluded: "Not applicable" },
  groups: [
    {
      title: "Responsibilities",
      rows: [
        { label: "Present the client or contact", values: ["Partner", "Receives the referral", "Is introduced"] },
        { label: "Technical advice", values: [false, true, "Participates"] },
        { label: "Negotiation and engagement", values: [false, true, "Engages"] },
        { label: "Service delivery", values: [false, true, "Receives deliverables"] },
      ],
    },
    {
      title: "Benefits and terms",
      rows: [
        { label: "Program commission", values: ["5% per service paid", false, false] },
        { label: "Eligible services", values: ["All services", "All", "Those they engage"] },
        { label: "Operational responsibility", values: ["None", "The firm's", "—"] },
        { label: "Operating countries", values: ["MX · US · ES", "MX · US · ES", "MX · US · ES"] },
      ],
    },
  ] satisfies { title: string; rows: { label: string; values: CompareValue[] }[] }[],
};

export const included = {
  eyebrow: { label: "Benefits", icon: shieldIcon, tone: "mint" as const },
  title: "The program includes",
  description: "Designed to make referring simple: you refer, the firm delivers.",
  items: [
    { title: "5% commission", text: "On every eligible service actually engaged and paid for as a result of your referral.", icon: includedIcons.tag, tone: "sky" as const },
    { title: "All eligible services", text: "Tax, internationalization, companies, holdings, wealth and international banking.", icon: includedIcons.sparkle, tone: "violet" as const },
    { title: "Zero operational responsibility", text: "You take on no operational responsibilities for any referred service.", icon: includedIcons.shield, tone: "mint" as const },
    { title: "Technical advice", text: "Our team advises the client from start to finish.", icon: includedIcons.document, tone: "lime" as const },
    { title: "Negotiation and engagement", text: "We negotiate and engage every referred service.", icon: includedIcons.handoff, tone: "violet" as const },
    { title: "Full execution", text: "The firm delivers the engaged service through to completion.", icon: includedIcons.chart, tone: "mint" as const },
    { title: "Confidentiality", text: "Client and referral information is handled confidentially.", icon: includedIcons.wave, tone: "lime" as const },
    { title: "Simple application", text: "Complete the consultation form and tell us you want to become a partner.", icon: includedIcons.cancel, tone: "sky" as const },
  ],
};

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Partners\nquestions",
    description: "Commission, eligible services and how to apply to the program.",
  },
  items: [
    { question: "How much can I earn as a partner?", answer: "A 5% commission on every eligible service actually engaged and paid for as a result of your referral." },
    {
      question: "Which services are eligible?",
      answer: "All of the firm's services: international tax planning, business internationalization, company formation, corporate structures and holdings, wealth structuring and international banking.",
    },
    { question: "Do I have to deliver the service?", answer: "No. Salguero Law handles the technical advice, negotiation, engagement and execution, with no operational responsibilities on your part." },
    {
      question: "Which clients can I refer?",
      answer: "Your own clients or business contacts looking to internationalize their business, optimize their tax burden or structure operations in Mexico, the United States or Spain.",
    },
    { question: "How do I apply to the program?", answer: "Complete the consultation form stating that you want to join the Referral Partner Program. We will reply within one business day." },
  ],
};
