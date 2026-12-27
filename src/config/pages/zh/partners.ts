/**
 * Partners page content (route "/zh/partners") – Referral Partner Program.
 * ------------------------------------------------------------
 * Every text and table value on the Partners page lives here.
 * Edit the values; the components in src/components/pricing/ render them.
 * Icons are SVG path data on the grid noted next to each set.
 */
import type { FaqContent } from "@/components/sections/Faq.astro";
import { getSite } from "@/i18n/site";
import { eyebrowIcons, gridIcon, includedIcons, shieldIcon } from "@/config/pages/shared";
import type { CompareValue, Plan } from "@/config/pages/types";

const siteConfig = getSite("zh-CN");

export const meta = {
  title: "合作伙伴",
  description: "推荐合作伙伴计划：向您的客户推荐我们的解决方案，每项实际签约并付款的服务可获得 5% 佣金。",
};

export const hero = {
  title: "推荐合作伙伴\n计划",
  description: "向您的客户或商业联系人推荐我们的咨询服务，每项实际签约并付款的合资格服务可获得 5% 佣金。",
  cta: { label: "申请加入计划", href: siteConfig.cta.href },
  /** Background photo (src/assets/images). */
  image: "/images/pricing/hero.png",
};

export const plans = {
  eyebrow: { label: "运作方式", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "您推荐，\n",
  titleMuted: "我们执行",
  description: "只需三个步骤。您提供人脉关系，Salguero Law 负责全部技术工作。",
  items: [
    {
      name: "1 · 您推荐",
      price: "第一步",
      period: "您的职责",
      description: "您引荐需要国际咨询服务的客户或商业联系人。",
      cta: { label: "申请加入计划", href: siteConfig.cta.href },
      features: ["识别理想客户", "让我们了解其需求", "无需承担运营工作"],
    },
    {
      name: "2 · 我们执行",
      price: "第二步",
      period: "我们的职责",
      description: "我们负责技术咨询、谈判、签约和执行。",
      cta: { label: "申请加入计划", href: siteConfig.cta.href },
      features: ["全程技术咨询", "谈判与签约", "执行已签约服务"],
    },
    {
      name: "3 · 您获得佣金",
      price: "5%",
      period: "佣金",
      badge: "您的收益",
      featured: true,
      description: "每项实际签约并付款的合资格服务，您均可获得 5% 佣金。",
      cta: { label: "申请加入计划", href: siteConfig.cta.href },
      features: [
        "涵盖律所全部服务",
        "每项签约并付款的服务 5%",
        "无运营责任",
      ],
    },
  ] satisfies Plan[],
};

export const compare = {
  eyebrow: { label: "职责分工", icon: gridIcon, tone: "violet" as const },
  title: "谁负责什么",
  intro: { title: "角色", text: "权责清晰：各方在计划中承担什么。" },
  /** Column headers. `featured` gets the navy column and the primary button. */
  plans: [
    { name: "合作伙伴", price: "5%", note: "每笔已付款推荐的佣金", cta: { label: "申请", href: siteConfig.cta.href } },
    {
      name: "Salguero Law",
      price: "执行",
      note: "咨询、谈判与交付",
      badge: "由律所负责",
      featured: true,
      cta: { label: "申请", href: siteConfig.cta.href },
    },
    { name: "最终客户", price: "签约", note: "所需服务", cta: { label: "申请", href: siteConfig.cta.href } },
  ],
  /** Screen-reader text for ticks and dashes. */
  labels: { included: "由该方负责", notIncluded: "不适用" },
  groups: [
    {
      title: "职责",
      rows: [
        { label: "引荐客户或联系人", values: ["合作伙伴", "接收推荐", "被引荐"] },
        { label: "技术咨询", values: [false, true, "参与"] },
        { label: "谈判与签约", values: [false, true, "签约"] },
        { label: "服务执行", values: [false, true, "接收交付成果"] },
      ],
    },
    {
      title: "权益与条件",
      rows: [
        { label: "计划佣金", values: ["每项已付款服务 5%", false, false] },
        { label: "合资格服务", values: ["全部服务", "全部", "其签约的服务"] },
        { label: "运营责任", values: ["无", "由律所承担", "—"] },
        { label: "运营国家", values: ["MX · US · ES", "MX · US · ES", "MX · US · ES"] },
      ],
    },
  ] satisfies { title: string; rows: { label: string; values: CompareValue[] }[] }[],
};

export const included = {
  eyebrow: { label: "权益", icon: shieldIcon, tone: "mint" as const },
  title: "计划包含",
  description: "让推荐变得简单：您引荐，律所执行。",
  items: [
    { title: "5% 佣金", text: "由您的推荐促成的每项实际签约并付款的合资格服务。", icon: includedIcons.tag, tone: "sky" as const },
    { title: "全部合资格服务", text: "税务、国际化、公司设立、控股、财富规划及国际银行。", icon: includedIcons.sparkle, tone: "violet" as const },
    { title: "零运营责任", text: "您对任何被推荐的服务均不承担运营责任。", icon: includedIcons.shield, tone: "mint" as const },
    { title: "技术咨询", text: "我们的团队自始至终为客户提供咨询。", icon: includedIcons.document, tone: "lime" as const },
    { title: "谈判与签约", text: "我们负责每项被推荐服务的谈判与签约。", icon: includedIcons.handoff, tone: "violet" as const },
    { title: "全程执行", text: "律所负责已签约服务的执行直至交付。", icon: includedIcons.chart, tone: "mint" as const },
    { title: "保密", text: "客户及被推荐人的信息均以保密方式处理。", icon: includedIcons.wave, tone: "lime" as const },
    { title: "申请简便", text: "填写咨询表单，并说明您希望成为合作伙伴。", icon: includedIcons.cancel, tone: "sky" as const },
  ],
};

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "常见问题", icon: eyebrowIcons.question, tone: "lime" },
    title: "合作伙伴\n常见问题",
    description: "佣金、合资格服务以及如何申请加入计划。",
  },
  items: [
    { question: "作为合作伙伴我能赚多少？", answer: "由您的推荐促成的每项实际签约并付款的合资格服务，均可获得 5% 佣金。" },
    {
      question: "哪些服务属于合资格服务？",
      answer: "律所的全部服务：国际税务规划、企业国际化、公司设立、公司架构与控股、财富架构设计及国际银行。",
    },
    { question: "我需要执行服务吗？", answer: "不需要。Salguero Law 负责技术咨询、谈判、签约和执行，您无需承担任何运营责任。" },
    {
      question: "我可以推荐哪些客户？",
      answer: "您自己的客户或商业联系人，只要他们希望实现业务国际化、优化税负，或在墨西哥、美国、西班牙搭建运营架构。",
    },
    { question: "如何申请加入计划？", answer: "填写咨询表单并注明您希望加入推荐合作伙伴计划。我们将在一个工作日内回复。" },
  ],
};
