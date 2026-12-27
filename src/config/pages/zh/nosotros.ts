/**
 * Nosotros page content (route "/zh/nosotros").
 * ------------------------------------------------------------
 * Every text, number and image on the Nosotros page lives here.
 * Edit the values; the components in src/components/about/ render them.
 * The "Insights" cards are the newest blog posts (src/content/blog).
 * Milestone years are placeholders – replace with the firm's real history.
 */
import { getSite } from "@/i18n/site";
import { eyebrowIcons } from "@/config/pages/shared";

const siteConfig = getSite("zh-CN");

export const meta = {
  title: "关于我们",
  description:
    "Salguero Law LLC：一家总部位于美国的律师事务所，专注于为在墨西哥、美国和西班牙之间经营的企业家、投资者和专业人士提供战略解决方案。",
};

export const hero = {
  /** Two-tone heading: first part grey, second part dark (each part on its own line on wide screens). */
  titleMuted: "全方位咨询",
  title: "助力企业无界发展",
  description:
    "一家总部位于美国的律师事务所，帮助企业家、投资者和专业人士实现业务国际化、优化税负并高效搭建运营架构。",
  primary: { label: "预约咨询", href: siteConfig.cta.href },
  /** Secondary button: the Referral Partner Program (src/i18n/site.ts). */
  secondary: siteConfig.liveDemo,
};

export const story = {
  eyebrow: { label: "我们的律所", icon: eyebrowIcons.question, tone: "lime" as const },
  paragraphs: [
    "Salguero Law LLC 创立于一个朴素的信念：跨越国界，仅仅注册一家公司远远不够，还需要理解法律、税务、公司和财富等层面在您的每个经营国家如何相互作用。",
    "因此，我们不止于在海外注册公司。我们全面分析每位客户的状况，量身设计个性化、高效且符合国际法规的解决方案。",
  ],
  /** Last paragraph, shown darker and bolder. */
  highlight: "如今，我们的业务遍及墨西哥、美国和西班牙，并持续在国际范围内拓展我们的商业合作伙伴网络。",
  /** Two photos under the text (wide one first). Paths in src/assets/images. */
  photos: [
    { src: "/images/about/reunion_de_empresarios_salguero_law_llc.jpg", alt: "顾问正在审阅国际案件的文件" },
    { src: "/images/about/Cliente_satisfecho_salguero_law_llc.jpeg", alt: "与企业家客户的工作会议" },
  ],
};

/** Value card icons: stroke paths on a 48×48 grid, drawn on a coloured tile. */
export const values = {
  eyebrow: { label: "我们的原则", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "指引我们的",
  titleMuted: "四条准则",
  items: [
    {
      title: "全面分析",
      text: "每一项建议都源于对法律、税务、公司和财富层面的综合审查。",
      tile: "#d6d7ea",
      icon: "M24 33c-6-4-10-7.5-10-12 0-3.3 2.5-6 5.5-6 2 0 3.5 1 4.5 2.6 1-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.7 5.5 6 0 4.5-4 8-10 12Z",
    },
    {
      title: "量身定制的方案",
      text: "拒绝套用模板：每个案件都根据其业务和所在国家量身设计。",
      tile: "#d6d7ea",
      icon: "M14 33c0-4 3-7 7-7s7 3 7 7m0-17.7c1.8.5 3 2 3 3.7s-1.2 3.2-3 3.7m2 3.6c2.4.9 4 3.4 4 6.7M21 23a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    },
    {
      title: "保密",
      text: "每位客户的信息在所有阶段均以保密方式处理。",
      tile: "#e6e7f4",
      icon: "m20 24 3 3 5-6m-4-7 9 3.5V23c0 5.5-4 9.5-9 11-5-1.5-9-5.5-9-11v-5.5l9-3.5Z",
    },
    {
      title: "清晰透明",
      text: "我们以通俗易懂的语言解释每个架构，绝不设置多余的繁琐条款。",
      tile: "#fbf6e4",
      icon: "M14 17.5c0-1.7 1.3-3 3-3h14c1.7 0 3 1.3 3 3v9c0 1.7-1.3 3-3 3h-9l-5 4v-4c-1.7 0-3-1.3-3-3v-9Z",
    },
  ],
};

export const history = {
  eyebrow: { label: "我们的历程", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "律所里程碑",
  description: "从最初几宗国际案件，到横跨三国的业务布局。",
  /** Card shown in the centre when the page loads (0 = first). */
  start: 2,
  /** Seconds between automatic steps (0 turns autoplay off). */
  autoplay: 3,
  labels: {
    region: "律所里程碑",
    prev: "上一个里程碑",
    next: "下一个里程碑",
  },
  /** `progress` = how much of the bar is filled (0–1). */
  milestones: [
    {
      year: "2023",
      title: "起点",
      text: "我们目睹太多企业在没有事先进行税务或财富分析的情况下就赴海外注册公司。",
      progress: 1 / 7,
    },
    {
      year: "2024",
      title: "Salguero Law 成立",
      text: "我们在美国创立了这家律所，秉持法律、税务、公司和财富四位一体的综合理念。",
      progress: 2 / 7,
    },
    {
      year: "2024",
      title: "首批墨美架构",
      text: "我们为在墨西哥和美国之间经营的企业设计了首批架构。",
      progress: 3 / 7,
    },
    {
      year: "2025",
      title: "通往西班牙的桥梁",
      text: "我们将西班牙纳入业务版图，并为客户拓展欧洲市场提供咨询。",
      progress: 4 / 7,
    },
    {
      year: "2025",
      title: "国际银行服务",
      text: "我们将国际银行咨询纳入我们所设计的每一个架构。",
      progress: 5 / 7,
    },
    {
      year: "2026",
      title: "推荐合作伙伴计划",
      text: "我们推出了合作伙伴计划：推荐我们的服务，每笔已付款服务可获 5% 佣金。",
      progress: 6 / 7,
    },
    {
      year: "2026",
      title: "国际合作伙伴网络",
      text: "我们扩大了商业合作伙伴网络，以便在更多司法辖区设立和运营。",
      progress: 1,
    },
  ],
};

/** Audience names shown as coloured tiles (sample names – replace with your customers). */
export const trustedBy = {
  eyebrow: { label: "我们的服务对象", icon: eyebrowIcons.s, tone: "sky" as const },
  /** `dark` = navy text for the darker navy tiles. */
  clinics: [
    { name: "企业家", bg: "#fbf6e4" },
    { name: "投资者", bg: "#f7f3e8" },
    { name: "专业人士", bg: "#e6e7f4" },
    { name: "家族办公室", bg: "#d6d7ea" },
    { name: "初创企业", bg: "#b4b6dd", dark: true },
    { name: "家族控股公司", bg: "#fbf6e4" },
    { name: "企业高管", bg: "#b4b6dd", dark: true },
    { name: "创始人", bg: "#d6d7ea" },
    { name: "顾问", bg: "#d6d7ea" },
    { name: "财富顾问", bg: "#ffffff" },
    { name: "国际运营者", bg: "#f1f2f4" },
    { name: "扩张中的企业", bg: "#e6e7f4" },
  ],
};

export const press = {
  eyebrow: { label: "洞察", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "媒体报道中的 Salguero Law",
  viewAll: { label: "查看全部", href: "/zh/blog" },
  /** Posts per page and the most pages shown in the pagination. */
  perPage: 3,
  maxPages: 5,
  labels: { pagination: "新闻分页", page: "第" },
};
