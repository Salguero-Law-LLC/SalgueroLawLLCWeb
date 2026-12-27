/**
 * Services page content (route "/en/services").
 * ------------------------------------------------------------
 * Every text, number and image on the Services page lives here.
 * Edit the values; the components in src/components/platform/ render them.
 * Image paths point to files in src/assets/images (rendered with getImage()).
 * Testimonial names are placeholders – replace with real clients.
 */
import { getSite } from "@/i18n/site";
import { channelIcons, eyebrowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";
import type { FeatureArt, Job, Tone } from "@/config/pages/types";

const siteConfig = getSite("en");

/** Extra eyebrow icon (28×28 grid, stroke only): four squares. */
const gridIcon =
  "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z";

const img = (file: string) => `/images/platform/${file}`;

export const meta = {
  title: "Services",
  description:
    "International tax planning, business internationalization, company formation, corporate structures and holdings, wealth structuring and international banking.",
};

/* ------------------------------------------------------------------ Hero */

export const hero = {
  /** Use "\n" for the line break from the design. */
  title: "Tax, structuring\nand international expansion",
  description:
    "Strategic solutions for entrepreneurs, investors and professionals looking to take their business international and optimize their operations with legal backing.",
  cta: { label: "Book a consultation", href: siteConfig.cta.href },
  image: img("hero-front-desk.avif"),
};

/* ---------------------------------------------------------- How it works */

export const howItWorks = {
  id: "process",
  heading: {
    eyebrow: { label: "How we work", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "This is how we design every structure.\n",
    titleMuted: "Step by step, no surprises.",
    description:
      "Every engagement starts with a comprehensive diagnosis. You can hire a single service line or build the complete structure with our team.",
  },
  /** Accessible name of the job tabs. */
  tabsLabel: "Phases of the process",
  /** Pill in the top right corner of every panel. */
  status: "In every case",
  jobs: [
    {
      id: "answer",
      number: "01",
      label: "Diagnose",
      title: "We understand your current situation.",
      description: "We analyze the legal, tax, corporate and wealth aspects of your company, together with your expansion goals.",
    },
    {
      id: "schedule",
      number: "02",
      label: "Design",
      title: "We compare jurisdictions and structures.",
      description: "We present alternatives in Mexico, the United States and Spain, along with their tax and legal implications.",
    },
    {
      id: "verify",
      number: "03",
      label: "Implement",
      title: "We incorporate and get you up and running.",
      description: "We form companies, organize documentation and coordinate the international banking you need.",
    },
    {
      id: "follow-up",
      number: "04",
      label: "Support",
      title: "Ongoing monitoring of your operations.",
      description: "We update your structure as regulations change and your international growth enters new stages.",
    },
  ] satisfies Job[],

  /** 01 Diagnose – contact channels and cases under review. */
  answer: {
    channels: ["Consultation", "Video call", "Email"],
    live: "In progress",
    listTitle: "Cases under review now",
    listCount: "3 active cases · 0 waiting",
    conversations: [
      { title: "Client · Mexico City", detail: "Looking to expand to the US", status: "Reviewing", avatar: img("avatar-maya.png") },
      { title: "Investor · Spain", detail: "Reviewing their tax structure", status: "Answered", avatar: img("avatar-daniel.png") },
      { title: "Entrepreneur · US", detail: "Holding for their operations", status: "Scheduled", avatar: img("avatar-ana.png") },
    ],
  },

  /** 02 Design – work schedule. */
  schedule: {
    calendarTitle: "Schedule · Week of Nov 16",
    calendarAvatar: img("avatar-dr-patel-sm.jpg"),
    synced: "Plan synced",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    times: ["9:00", "9:30", "10:00", "10:30", "11:00"],
    /** One string per day, one letter per time: "-" taken, "o" open, "x" booked. */
    slots: ["-o--o", "o--o-", "--o--", "-o-xo", "o--o-"],
    quote: "“Thursday morning works for me.”",
    quoteAvatar: img("avatar-maya-2.jpg"),
    booking: {
      title: "Client · Design session",
      detail: "Thu, Nov 19 · 10:30 · Salguero Law team",
      status: "Scheduled",
      avatar: img("avatar-maya-2.jpg"),
    },
    confirmation: "Confirmation sent to your email",
  },

  /** 03 Implement – case checklist. */
  verify: {
    patient: "MX case · New operations",
    plan: "Incorporation and tax structure",
    avatar: img("avatar-daniel-2.jpg"),
    status: "Validated",
    rows: [
      { label: "Legal status", value: "Reviewed" },
      { label: "Tax burden", value: "Optimized" },
      { label: "Corporate structure", value: "Designed" },
      { label: "Wealth risk", value: "Covered" },
      { label: "Formation documents", value: "In progress" },
    ],
    timer: "Progress updated in 48 h",
    api: { label: "Legal-tax team", status: "200 OK" },
    note: "Progress summary for the client",
  },

  /** 04 Support – milestones and the client channel. */
  followUp: {
    events: [
      {
        when: "48 h before",
        title: "Session reminder",
        detail: "“See you Thursday at 10:30. Please confirm your attendance.”",
        status: "Sent",
        tone: "blue" as Tone,
        avatar: img("avatar-maya-2.jpg"),
      },
      {
        when: "Client confirmed",
        title: "Session scheduled",
        detail: "Confirmed by email",
        status: "Confirmed",
        tone: "green" as Tone,
        avatar: img("avatar-maya-2.jpg"),
      },
      {
        when: "Milestone completed",
        title: "Company incorporated",
        detail: "Registration completed in 4 days",
        status: "Completed",
        tone: "violet" as Tone,
        avatar: img("avatar-ana-2.jpg"),
      },
      {
        when: "Follow-up",
        title: "Quarterly review",
        detail: "“How did the operation progress?” · Review scheduled",
        status: "Scheduled",
        tone: "grey" as Tone,
        avatar: img("avatar-daniel-2.jpg"),
      },
    ],
    phone: {
      sender: "Salguero Law",
      message: "See you Thursday at 10:30. Reply YES to confirm.",
      reply: "YES",
      confirmation: "Confirmed ✓",
    },
  },
};

/* --------------------------------------------------------------- Services */

export const features = {
  heading: {
    eyebrow: { label: "Services", icon: gridIcon, tone: "violet" as const },
    title: "Six service lines",
    description: "Each line works together with the others so your structure functions as a whole.",
  },
  items: [
    {
      art: "records" as FeatureArt,
      title: "International tax planning",
      description: "We optimize your tax burden with structures aligned with international regulations.",
      background: "#d6d7ea",
    },
    {
      art: "language" as FeatureArt,
      title: "Business internationalization",
      description: "We take your business into new countries with a well-ordered legal and tax presence.",
      background: "#d6d7ea",
    },
    {
      art: "handoff" as FeatureArt,
      title: "Company formation",
      description: "We incorporate in the United States and other jurisdictions, ready to operate.",
      background: "#e6e7f4",
    },
    {
      art: "calls" as FeatureArt,
      title: "Corporate structures and holdings",
      description: "We design efficient, transparent holdings and international structures.",
      background: "#fbf6e4",
    },
    {
      art: "rules" as FeatureArt,
      title: "Wealth structuring",
      description: "We protect personal and family assets with tailored structures.",
      background: "#f1f2f4",
    },
    {
      art: "safety" as FeatureArt,
      title: "International banking",
      description: "Advice on accounts and efficient international banking operations.",
      background: "#f5f3ee",
    },
  ],
  /** Text inside the small illustrations of the cards. */
  art: {
    records: {
      record: "Tax profile",
      person: { name: "Tax team", detail: "Annual review", avatar: img("avatar-call-2.png") },
      notes: "Case notes",
    },
    language: { badge: "MX", quote: "“Which country do you want to operate in first?”", detail: "Mexico · US · Spain" },
    handoff: {
      person: { name: "Corporate team", detail: "Delaware incorporation", avatar: img("avatar-call-3.png") },
      summary: "File delivered",
      status: "In progress",
    },
    calls: {
      title: "Recent cases",
      rows: [
        { name: "MX–US Holding Structure", status: "Designed", tone: "blue" as Tone, avatar: img("avatar-call-1.png") },
        { name: "Expansion to Spain New operation", status: "In progress", tone: "blue" as Tone, avatar: img("avatar-call-2.png") },
        { name: "Tax restructuring Review", status: "Referred", tone: "green" as Tone, avatar: img("avatar-call-3.png") },
      ],
    },
    rules: {
      /** 5 columns × 6 rows: "o" open, "-" taken, "x" cancelled. */
      slots: ["ooooo", "-oooo", "o-ooo", "oxooo", "ooo-o", "ooooo"],
      cancelled: "×",
      person: { name: "MX client", detail: "Family wealth", avatar: img("avatar-maya.png") },
      badge: "+1 active structure",
    },
    safety: { quote: "“I need to open accounts for my holding”", title: "Banking team", detail: "Connected now" },
  },
};

/* ---------------------------------------------------------- Jurisdictions */

export const integrations = {
  /** Anchor used by the footer link "/en/services#jurisdictions". */
  id: "jurisdictions",
  heading: {
    eyebrow: { label: "Jurisdictions", icon: gridIcon, tone: "violet" as const },
    title: "We operate in\n",
    titleMuted: "Mexico, the United States and Spain",
    description: "We also incorporate companies in other jurisdictions through our network of international partners.",
  },
  /** Accessible name of the logo list. */
  listLabel: "Jurisdictions and partner networks",
  /** Two rows: the first scrolls left, the second right. Editable list. */
  rows: [
    [
      { name: "Mexico", category: "Country of operation", color: "#272856" },
      { name: "United States", category: "Firm presence", color: "#272856" },
      { name: "Spain", category: "Country of operation", color: "#d6d7ea" },
      { name: "Latin America", category: "Partner network", color: "#e6e7f4" },
      { name: "Europe", category: "Partner network", color: "#d6d7ea" },
      { name: "Other jurisdictions", category: "Formation via partners", color: "#272856" },
    ],
    [
      { name: "Delaware", category: "US incorporation", color: "#272856" },
      { name: "Florida", category: "US incorporation", color: "#d6d7ea" },
      { name: "Texas", category: "US operations", color: "#e6e7f4" },
      { name: "Madrid", category: "Expansion in Spain", color: "#d6d7ea" },
      { name: "Barcelona", category: "Expansion in Spain", color: "#272856" },
      { name: "Mexico City", category: "Operations in Mexico", color: "#272856" },
    ],
  ],
  /** Pixels per second of the scrolling rows. */
  speed: 40,
};

/* ----------------------------------------------------------------- Setup */

export const setup = {
  heading: {
    eyebrow: { label: "Getting started", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "This is how your case begins\n",
    titleMuted: "in three steps",
  },
  steps: [
    {
      number: "01",
      when: "Day 1",
      title: "Book your consultation",
      description: "Tell us where you operate today and where you want to grow: Mexico, the United States, Spain or another jurisdiction.",
    },
    {
      number: "02",
      when: "Week 1",
      title: "Receive your diagnosis",
      description: "We review the legal, tax, corporate and wealth aspects, and present the recommended structure.",
    },
    {
      number: "03",
      when: "Under way",
      title: "We implement and support you",
      description: "We incorporate, coordinate banking and monitor your international operations.",
    },
  ],
};

/* -------------------------------------------------------------- Channels */

export const channels = {
  heading: {
    eyebrow: { label: "Channels", icon: gridIcon, tone: "violet" as const },
    title: "One team,\n",
    titleMuted: "every channel",
    description: "We work by phone, video call, email and document management, applying the same standard to every case.",
  },
  items: [
    {
      icon: "phone" as keyof typeof channelIcons,
      title: "Phone or video call",
      description: "Sessions with the legal-tax team, wherever you are.",
      background: "#d6d7ea",
    },
    {
      icon: "text" as keyof typeof channelIcons,
      title: "Messaging",
      description: "Quick answers on the progress of your case.",
      background: "#d6d7ea",
    },
    {
      icon: "web" as keyof typeof channelIcons,
      title: "Client portal",
      description: "Documents and the status of your structure in one place.",
      background: "#e6e7f4",
    },
    {
      icon: "fax" as keyof typeof channelIcons,
      title: "Document management",
      description: "Contracts, minutes and files organized and signed.",
      background: "#fbf6e4",
    },
  ],
};

/* ---------------------------------------------------------- Testimonials */

export const testimonials = {
  heading: {
    eyebrow: { label: "Results", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "What our clients value",
  },
  items: [
    {
      quote: "“They didn't just incorporate the company: they reviewed taxes, banking and risks before recommending the structure.”",
      name: "Entrepreneur client",
      role: "MX–US operations — sample name",
      avatar: img("testimonial-lena-ortiz.jpg"),
    },
    {
      quote: "“For the first time, one firm sees both the tax and the legal side at once. The expansion to Spain was organized from day one.”",
      name: "Investor client",
      role: "Expansion to Spain — sample name",
      avatar: img("testimonial-rosa-delgado.jpg"),
    },
    {
      quote: "“The holding structure is clear to the whole team. We know what goes in each country and why.”",
      name: "Operations director",
      role: "International holding — sample name",
      avatar: img("testimonial-mark-ellison.jpg"),
    },
  ],
};

/* ------------------------------------------------------------------- FAQ */

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Services\n",
    titleMuted: "questions",
    description: "What we do, where we operate and how your structure comes together.",
  },
  items: [
    {
      question: "What does the initial diagnosis include?",
      answer: "We review your legal, tax, corporate and wealth situation, and where you operate today. From that, we design the recommended structure.",
    },
    {
      question: "Can you incorporate in the United States?",
      answer: "Yes. We incorporate companies in the United States and other jurisdictions, and coordinate each entity's ongoing operations.",
    },
    {
      question: "Which countries do you operate in?",
      answer: "We operate in Mexico, the United States and Spain, with a presence in the United States and a network of partners for other jurisdictions.",
    },
    {
      question: "Do you advise on international banking?",
      answer: "Yes, as part of the structure: we support you in opening and operating international accounts for your company or holding.",
    },
    {
      question: "Do you work with clients in several countries?",
      answer: "Yes. Many of our clients operate across Mexico, the United States and Spain; we design the structure with that combined operation in mind.",
    },
    {
      question: "How do I get started?",
      answer: "Book a consultation. We review your case and determine whether you need a single service line or the full structure.",
    },
  ],
};
