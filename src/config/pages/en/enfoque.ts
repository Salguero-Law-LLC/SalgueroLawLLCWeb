/**
 * Enfoque page content (route "/en/enfoque").
 * ------------------------------------------------------------
 * Every text, number and image on the Enfoque page lives here.
 * Edit the values; the components in src/components/security/ render them.
 */
import type { FaqContent } from "@/components/sections/Faq.astro";
import { getSite } from "@/i18n/site";
import { eyebrowIcons, shieldIcon } from "@/config/pages/shared";
import type { StatusTone } from "@/config/pages/types";

const siteConfig = getSite("en");

export const meta = {
  title: "Approach",
  description:
    "We take a comprehensive look at your legal, tax, corporate and wealth situation to design personalized, efficient solutions aligned with international regulations.",
};

export const hero = {
  title: "Much more than\nforming companies",
  description: "We don't stop at forming companies abroad: we analyze every case in full to design the right structure from the start.",
  cta: { label: "Book a consultation", href: siteConfig.cta.href },
  /** Background photo (src/assets/images). */
  image: "/images/security/hero.png",
};

export const standards = {
  /** Anchor used by the footer ("Standards" → /en/enfoque#standards). */
  id: "standards",
  eyebrow: { label: "Areas of analysis", icon: shieldIcon, tone: "mint" as const },
  title: "Four perspectives,\n",
  titleMuted: "one structure",
  items: [
    { title: "Legal", text: "Contracts, obligations and risks" },
    { title: "Tax", text: "An efficient, lawful tax burden" },
    { title: "Corporate", text: "Companies, subsidiaries and holdings" },
    { title: "Wealth", text: "Protection of personal assets" },
    { title: "International", text: "Regulations and treaties by country" },
  ],
};

export const privacy = {
  eyebrow: { label: "Our method", icon: shieldIcon, tone: "white" as const },
  title: "A comprehensive analysis in every case. ",
  titleAccent: "Four areas, one solution.",
  tabsLabel: "The four areas Salguero Law analyzes",
  cta: { label: "Book a consultation", href: siteConfig.cta.href },
  steps: [
    {
      tab: "Legal",
      title: "Legal backing\nfrom the very first step",
      text: "We review contracts, bylaws and obligations in every country where you operate, so your structure is built on solid foundations.",
      card: {
        title: "Legal review",
        number: "",
        rows: [
          { label: "Contracts and bylaws", status: "Reviewed", tone: "ink" as StatusTone },
          { label: "Obligations by country", status: "Reviewed", tone: "ink" as StatusTone },
          { label: "Legal risks", status: "Mapped", tone: "ink" as StatusTone },
        ],
      },
    },
    {
      tab: "Tax",
      title: "Your tax burden\nunder control",
      text: "We analyze the taxes and treaties applicable in Mexico, the United States and Spain to optimize your burden within the law.",
      card: {
        title: "Tax review",
        number: "02",
        rows: [
          { label: "Mexico · Local operations", status: "Analyzed", tone: "blue" as StatusTone },
          { label: "US · Structure", status: "Analyzed", tone: "blue" as StatusTone },
          { label: "Spain · Expansion", status: "Under review", tone: "red" as StatusTone },
        ],
      },
    },
    {
      tab: "Corporate",
      title: "The structure\nyour business needs",
      text: "Holdings, subsidiaries and companies organized around your partners, your operations and your international growth plans.",
      card: {
        title: "Corporate structure",
        number: "03",
        rows: [
          { label: "International holding", status: "Designed", tone: "blue" as StatusTone },
          { label: "Subsidiaries by country", status: "Designed", tone: "blue" as StatusTone },
          { label: "Corporate governance", status: "Defined", tone: "blue" as StatusTone },
        ],
      },
    },
    {
      tab: "Wealth",
      title: "Your wealth,\nprotected",
      text: "We structure personal and family assets to protect them from the risks that come with operating in several countries.",
      card: {
        title: "Asset protection",
        number: "04",
        rows: [
          { label: "Personal assets", status: "Protected", tone: "ink" as StatusTone },
          { label: "Family wealth", status: "Structured", tone: "ink" as StatusTone },
          { label: "Continuity plan", status: "Ready", tone: "ink" as StatusTone },
        ],
      },
    },
  ],
  note: "Diagnosis first. Structure second — never the other way around.",
  stats: [
    { value: "4", label: "Areas analyzed\nin every case" },
    { value: "100%", label: "Of cases begin with\na comprehensive diagnosis" },
    { value: "MX·US·ES", label: "Mexico, the US and Spain\nthrough a single lens" },
  ],
};

export const compliance = {
  /** Anchor used by the footer ("Commitments" → /en/enfoque#commitments). */
  id: "commitments",
  eyebrow: { label: "Commitments", icon: shieldIcon, tone: "mint" as const },
  title: "How we work\n",
  titleMuted: "every case",
  description: "What you can expect from Salguero Law, from the first consultation through the ongoing monitoring of your structure.",
  items: [
    { title: "Diagnosis before action", text: "No structure is proposed without reviewing the legal, tax, corporate and wealth aspects." },
    { title: "Tailored solutions", text: "Every client receives a solution tailored to their operations and their countries." },
    { title: "Aligned with regulations", text: "We design efficient structures that comply with current international regulations." },
    { title: "Multidisciplinary team", text: "Lawyers and tax advisors coordinated on the same case." },
    { title: "Confidentiality", text: "Your information is handled confidentially at every stage." },
    { title: "Ongoing support", text: "We monitor your structure and the regulatory changes that affect it." },
  ],
};

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Approach\n",
    titleMuted: "questions",
    description: "The essentials of our method before you book your consultation.",
  },
  items: [
    {
      question: "How is your approach different?",
      answer: "We don't stop at forming companies abroad. We analyze your legal, tax, corporate and wealth situation in full before designing any structure.",
    },
    {
      question: "Are the solutions tailored?",
      answer: "Yes. Every structure is designed around your operations, your current and destination countries —Mexico, the United States, Spain or others— and your wealth goals.",
    },
    {
      question: "Do you work with international regulations?",
      answer: "Yes. Structures are designed in line with current international regulations and with advice from our network of partners where applicable.",
    },
    {
      question: "What happens after the diagnosis?",
      answer: "We present the recommended structure and, if you decide to move forward, we implement it: formation, international banking and ongoing support.",
    },
    {
      question: "How do you protect my information?",
      answer: "Every case is handled confidentially. Your information is used only to analyze and design your structure.",
    },
  ],
};
