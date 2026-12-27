/**
 * Home page content (route "/").
 * ------------------------------------------------------------
 * Every text, number and image on the home page lives here.
 * Edit the values; the components in src/components/home/ render them.
 * Icons are SVG path data drawn on the grid noted next to each set.
 * Testimonial names and figures are placeholders – replace with real data.
 */
import { getSite } from "@/i18n/site";
import { eyebrowIcons, flowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";
import type { PillTone } from "@/config/pages/types";

const siteConfig = getSite("en");

export const hero = {
  /** The heading is split in two lines; the animated waveform sits between "titleStart" and "titleEnd". */
  titleStart: "Global businesses,",
  titleEnd: "structured",
  titleLine2: "with legal and tax clarity",
  description:
    "A US-based firm advising entrepreneurs, investors and professionals on internationalizing their businesses, optimizing their tax burden and structuring their operations efficiently.",
  primary: { label: "Book a consultation", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo (src/assets/images). */
  image: "/images/home/hero-background.png",

  /** The flow diagram under the buttons (desktop and tablet). */
  flow: {
    label: "How we handle your case, step by step",
    note: "Comprehensive assessment\nbefore incorporating",
    inputs: [
      { label: "Your current business", icon: flowIcons.phone },
      { label: "Goals and countries", icon: flowIcons.chat },
      { label: "Documentation", icon: flowIcons.fax },
    ],
    steps: [
      { label: "We analyze your case", icon: flowIcons.plusCircle },
      { label: "We design the structure", icon: flowIcons.calendar },
      { label: "We implement and follow up", icon: flowIcons.check },
    ],
    outputs: [
      { label: "Tax structure", icon: flowIcons.calendar },
      { label: "Corporate structure", icon: flowIcons.chart },
      { label: "Asset protection", icon: flowIcons.inbox },
    ],
    call: {
      name: "Salguero Law",
      status: "Analyzing your case",
      live: "LIVE",
      message: "We review your legal, tax, corporate and asset situation to design a solution tailored to you.",
      replies: ["Book an assessment", "View services"],
    },
  },
};

/** "360°" section: big number in the middle, photos and mini cards around it. */
export const resolved = {
  stat: "360°",
  title: "From a review of your situation to a proposed structure",
  description: "We don't stop at incorporating companies: we analyze your case as a whole to design efficient solutions aligned with international regulations.",
  /** Photos around the number (decorative, so no alt text needed). */
  photos: {
    reader: "/images/home/triunfo_empresarial.jpg",
    family: "/images/home/hombre_de_negocios.jpg",
    corridor: "/images/home/business.jpg",
    hands: "/images/home/empresas.jpg",
  },
  callLog: {
    name: "Initial assessment",
    time: "Step 1",
    rows: [
      { label: "Tax review", time: "Completed" },
      { label: "Proposed structure", time: "Under review" },
    ],
  },
  insurance: {
    title: "Asset review…",
    date: "Today",
    badge: "Validated",
    plan: "Holdings and companies",
    member: "File ··· 4471",
    status: "Active",
  },
  weekly: {
    title: "Your case summary…",
    rows: [
      { label: "Areas analyzed", value: "4", accent: true },
      { label: "Jurisdictions considered", value: "MX · US · ES", accent: true },
      { label: "Services available", value: "6 lines", accent: true },
      { label: "Pending on your side", value: "1", accent: false },
    ],
  },
  refill: { title: "Structure proposal sent for review", meta: "Your case · today" },
};

/** "Results" band: testimonial + four numbers on the navy gradient. */
export const results = {
  eyebrow: { label: "Results", icon: eyebrowIcons.s, tone: "white" as const },
  title: "What a well-designed structure\n",
  titleMuted: "can do for your business",
  quote: {
    /** The quote is split in three parts; `highlight` is shown in gold. */
    before: "“With Salguero Law ",
    highlight: "we analyzed everything before incorporating",
    after: ": legal, tax, corporate and asset matters. Only then did we design. That is the difference.”",
    name: "Joann Salguero",
    role: "CEO and founder of Salguero Law",
    image: "/images/home/Joann-Salguero-Guerro.png",
    imageAlt: "Portrait of a corporate client",
  },
  /** Numbers count up when they scroll into view (prefix and suffix are kept). */
  stats: [
    { value: "6", label: "Specialized\nservice lines", count: true },
    { value: "4", label: "Areas analyzed\nin every case", count: true },
    { value: "3", label: "Jurisdictions\ncovered", count: true },
    { value: "360°", label: "Comprehensive view\nof your operation", count: false },
  ],
};

/** "How it works": four jobs, switched by tabs (and by scrolling on desktop). */
export const jobs = {
  eyebrow: { label: "How we work", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "A clear method,\n",
  titleMuted: "from start to finish.",
  description:
    "Internationalizing without a prior assessment tends to be costly. We start with a single service line or design the complete structure.",
  live: "From the very first consultation",
  tabsLabel: "Phases of the Salguero Law method",
  items: [
    {
      id: "answer",
      label: "Assess",
      title: "We understand where you stand.",
      description: "We review your legal, tax, corporate and asset situation, and where you operate today: Mexico, the United States or Spain.",
    },
    {
      id: "schedule",
      label: "Design",
      title: "A structure built around you.",
      description: "We compare jurisdictions and design a tax and corporate structure aligned with international regulations.",
    },
    {
      id: "verify",
      label: "Implement",
      title: "Incorporation and operations in order.",
      description: "We incorporate companies, coordinate international banking and get your operations ready to grow.",
    },
    {
      id: "follow-up",
      label: "Support",
      title: "Ongoing follow-up.",
      description: "We monitor your obligations, regulatory changes and the new stages of your international expansion.",
    },
  ],

  /** Mock-up content for each job (illustrations built in HTML/CSS). */
  answer: {
    channels: ["Consultation", "Video call", "Email"],
    live: "In progress",
    header: { title: "Client conversations", meta: "3 active cases · 0 waiting" },
    conversations: [
      { name: "Call · MX client", text: "Wants to expand to the US", status: "Analyzing", avatar: "/images/home/avatar-maya-call.png" },
      { name: "Email · Investor", text: "Reviewing their tax structure", status: "Answered", avatar: "/images/home/avatar-daniel-text.png" },
      { name: "Video call · Entrepreneur", text: "International holding", status: "Scheduled", avatar: "/images/home/avatar-ana-chat.png" },
    ],
  },
  schedule: {
    calendar: "Schedule · Week of Nov 16",
    doctorAvatar: "/images/home/avatar-dr-patel.jpg",
    synced: "Plan synced",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    times: ["9:00", "9:30", "10:00", "10:30", "11:00"],
    /** Slot state per day and time: 0 = taken, 1 = open, 2 = just booked. */
    slots: [
      [0, 1, 0, 0, 1],
      [1, 0, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 2, 1],
      [1, 0, 0, 1, 0],
    ],
    quote: "“Thursday morning works for me.”",
    booked: { title: "Client · Design session", meta: "Thu, Nov 19 · 10:30 · Salguero Law team", status: "Scheduled" },
    sms: "Confirmation sent to your email",
    patientAvatar: "/images/home/avatar-maya.jpg",
  },
  verify: {
    patient: { name: "MX case · New operations", plan: "Tax and corporate review", status: "Validated", avatar: "/images/home/avatar-daniel.jpg" },
    rows: [
      { label: "Legal situation", value: "Reviewed" },
      { label: "Tax burden", value: "Optimizable" },
      { label: "Current structure", value: "Documented" },
      { label: "Asset risk", value: "Assessed" },
      { label: "Proposed jurisdictions", value: "MX · US · ES" },
    ],
    timer: "Initial review within 48 h",
    payer: { label: "Legal-tax team", status: "200 OK" },
    note: "Summary shared with the client",
  },
  followUp: {
    timeline: [
      { tag: "48 h before", title: "Session reminder", text: "“See you Thursday at 10:30. Please confirm attendance.”", status: "Sent", tone: "blue" as PillTone, avatar: "/images/home/avatar-maya.jpg" },
      { tag: "Client confirmed", title: "Session scheduled", text: "Confirmed by email", status: "Confirmed", tone: "mint" as PillTone, avatar: "/images/home/avatar-maya.jpg" },
      { tag: "Milestone completed", title: "Company incorporated", text: "Client registered in 4 days", status: "Completed", tone: "violet" as PillTone, avatar: "/images/home/avatar-ana.jpg" },
      { tag: "Follow-up", title: "Quarterly review", text: "“How is the operation going?” · Review scheduled", status: "Scheduled", tone: "grey" as PillTone, avatar: "/images/home/avatar-daniel.jpg" },
    ],
    phone: {
      sender: "Salguero Law",
      incoming: "See you Thursday at 10:30. Reply YES to confirm.",
      reply: "YES",
      confirmed: "Confirmed ✓",
    },
  },
};

/** "Built for how clinics work": six feature cards, each with a small mock-up. */
export const platform = {
  eyebrow: {
    label: "Services",
    icon: "M8.87 8.87h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z",
    tone: "violet" as const,
  },
  title: "Six service lines, one team",
  description: "Strategic solutions that let your business operate with tax efficiency and legal backing in every country.",
  /** Card order = grid order (left to right, top to bottom). */
  cards: {
    records: {
      title: "International tax planning",
      description: "We optimize your tax burden within current regulations.",
      record: "Tax file",
      doctor: { name: "Tax team", time: "Annual review", avatar: "/images/home/pexels-pavel-danilyuk-8112138.jpg" },
      notes: "Case notes",
    },
    language: {
      title: "Business internationalization",
      description: "We expand your business into new markets with a solid legal structure.",
      code: "EN",
      quote: "“Which country do you want to operate in first?”",
      meta: "Mexico · US · Spain",
    },
    handoff: {
      title: "Company formation",
      description: "We incorporate in the United States and other jurisdictions, ready to operate.",
      person: { name: "Corporate team", topic: "Delaware", avatar: "/images/home/pexels-mart-production-7255424.jpg" },
      summary: "File delivered",
      status: "In progress",
    },
    log: {
      title: "Corporate structures and holdings",
      description: "We design orderly, efficient holdings and international structures.",
      heading: "Recent cases",
      calls: [
        { name: "MX–US holding", topic: "Structure", status: "Designed", transferred: false, avatar: "/images/home/avatar-maya-small.png" },
        { name: "ES operation", topic: "Expansion", status: "In progress", transferred: false, avatar: "/images/home/avatar-daniel-small.png" },
        { name: "Tax restructuring", topic: "Review", status: "Referred", transferred: true, avatar: "/images/home/avatar-tom.png" },
      ],
    },
    rules: {
      title: "Asset structuring",
      description: "We protect your assets with structures aligned with your goals.",
      filled: "+1 active structure",
      doctor: { name: "MX client", time: "Family assets", avatar: "/images/home/pexels-tima-miroshnichenko-7567302.jpg" },
    },
    safety: {
      title: "International banking",
      description: "We advise you on operating with international banking efficiently.",
      quote: "“I need to open accounts for my holding”",
      line: { name: "Banking team", status: "Connected now" },
    },
  },
};

/** "Security": four steps (tabs) with a card each, then three numbers. */
export const security = {
  eyebrow: {
    label: "Approach",
    icon: "M11.78 13.95l1.64 1.64 2.95-3.11M13.99 8.05l5.33 2.05v3.69c0 3.12-2.29 5.25-5.33 6.15-3.03-.9-5.33-3.03-5.33-6.15V10.1l5.33-2.05Z",
    tone: "white" as const,
  },
  title: "Comprehensive analysis in every case.\n",
  titleAccent: "Four perspectives, one solution.",
  tabsLabel: "The four areas Salguero Law analyzes",
  cta: { label: "Book a consultation", href: siteConfig.cta.href },
  steps: [
    {
      label: "Legal",
      title: "Legal backing\nfrom day one",
      description: "We review contracts, obligations and legal risks before incorporating or restructuring any operation.",
      card: {
        title: "Legal review",
        number: "",
        rows: [
          { label: "Contracts and bylaws", status: "Reviewed", blocked: false },
          { label: "Country-by-country obligations", status: "Reviewed", blocked: false },
          { label: "Legal risks", status: "Mapped", blocked: false },
        ],
      },
    },
    {
      label: "Tax",
      title: "Tax burden\nunder control",
      description: "We analyze how taxes and treaties affect your operation to design a tax-efficient structure.",
      card: {
        title: "Tax review",
        number: "02",
        rows: [
          { label: "Mexico · Local operation", status: "Analyzed", blocked: false },
          { label: "US · Structure", status: "Analyzed", blocked: false },
          { label: "Spain · Expansion", status: "Pending", blocked: true },
        ],
      },
    },
    {
      label: "Corporate",
      title: "The structure\nyour business needs",
      description: "Holdings, subsidiaries and companies designed around your goals, partners and countries of operation.",
      card: {
        title: "Corporate structure",
        number: "03",
        rows: [
          { label: "International holding", status: "Designed", blocked: false },
          { label: "Subsidiaries by country", status: "Designed", blocked: false },
          { label: "Corporate governance", status: "Defined", blocked: false },
        ],
      },
    },
    {
      label: "Assets",
      title: "Your assets,\nprotected",
      description: "We structure assets and operations to protect personal and family wealth in an orderly way.",
      card: {
        title: "Asset protection",
        number: "04",
        rows: [
          { label: "Personal assets", status: "Protected", blocked: false },
          { label: "Family wealth", status: "Structured", blocked: false },
          { label: "Continuity plan", status: "Ready", blocked: false },
        ],
      },
    },
  ],
  statsLabel: "Confidentiality and compliance at every stage.",
  stats: [
    { value: "4", label: "Areas analyzed\nin every case", count: true },
    { value: "100%", label: "Of cases with\na prior assessment", count: false },
    { value: "MX·US·ES", label: "Countries of operation\ncovered", count: false },
  ],
};

/** FAQ (shared Faq component; also used for the FAQPage JSON-LD). */
export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "Frequently asked\n",
    titleMuted: "questions",
    description: "Straightforward answers about our services, our method and the Partner Program.",
  },
  items: [
    {
      question: "Which countries do you operate in?",
      answer: "We have a presence in the United States and operate in Mexico, the United States and Spain, and we also incorporate companies in other jurisdictions depending on the case.",
    },
    {
      question: "Do you only incorporate companies?",
      answer: "No. We thoroughly analyze each client's legal, tax, corporate and asset situation to design personalized, efficient solutions.",
    },
    {
      question: "What services do you offer exactly?",
      answer: "International tax planning, business internationalization, company formation, corporate structures and holdings, asset structuring and international banking.",
    },
    {
      question: "How do you protect my case information?",
      answer: "Every case is handled confidentially. We comprehensively analyze your information before proposing any structure.",
    },
    {
      question: "How do I get started?",
      answer: "Book a consultation: we review your current situation and define the next step, whether it is a single service line or the complete structure.",
    },
    {
      question: "What is the Referral Partner Program?",
      answer: "You can offer our services to your clients or contacts and receive a 5% commission for every service actually engaged and paid for. We take care of everything else.",
    },
  ],
};
