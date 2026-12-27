/**
 * Enfoque page content (route "/zh/enfoque").
 * ------------------------------------------------------------
 * Every text, number and image on the Enfoque page lives here.
 * Edit the values; the components in src/components/security/ render them.
 */
import type { FaqContent } from "@/components/sections/Faq.astro";
import { getSite } from "@/i18n/site";
import { eyebrowIcons, shieldIcon } from "@/config/pages/shared";
import type { StatusTone } from "@/config/pages/types";

const siteConfig = getSite("zh-CN");

export const meta = {
  title: "方法",
  description:
    "我们全面分析您的法律、税务、公司及财富状况，为您设计个性化、高效且符合国际法规的解决方案。",
};

export const hero = {
  title: "远不止\n注册公司",
  description: "我们不止于在海外注册公司：我们对每个案件进行全面分析，从一开始就设计出正确的架构。",
  cta: { label: "预约咨询", href: siteConfig.cta.href },
  /** Background photo (src/assets/images). */
  image: "/images/security/hero.png",
};

export const standards = {
  /** Anchor used by the footer ("Standards" → /zh/enfoque#standards). */
  id: "standards",
  eyebrow: { label: "分析领域", icon: shieldIcon, tone: "mint" as const },
  title: "四个视角，\n",
  titleMuted: "一个架构",
  items: [
    { title: "法律", text: "合同、义务与风险" },
    { title: "税务", text: "高效且合法的税负" },
    { title: "公司", text: "公司、子公司与控股公司" },
    { title: "财富", text: "保护个人资产" },
    { title: "国际", text: "各国法规与税收协定" },
  ],
};

export const privacy = {
  eyebrow: { label: "我们的方法", icon: shieldIcon, tone: "white" as const },
  title: "每个案件都进行全面分析。",
  titleAccent: "四个领域，一个方案。",
  tabsLabel: "Salguero Law 分析的四个领域",
  cta: { label: "预约咨询", href: siteConfig.cta.href },
  steps: [
    {
      tab: "法律",
      title: "从第一步起\n提供法律保障",
      text: "我们审查您在各个经营国家的合同、章程和义务，确保架构建立在坚实的基础之上。",
      card: {
        title: "法律审查",
        number: "",
        rows: [
          { label: "合同与章程", status: "已审查", tone: "ink" as StatusTone },
          { label: "各国义务", status: "已审查", tone: "ink" as StatusTone },
          { label: "法律风险", status: "已梳理", tone: "ink" as StatusTone },
        ],
      },
    },
    {
      tab: "税务",
      title: "税负\n尽在掌控",
      text: "我们分析墨西哥、美国和西班牙适用的税收与协定，在合法范围内优化您的税负。",
      card: {
        title: "税务审查",
        number: "02",
        rows: [
          { label: "墨西哥 · 本地运营", status: "已分析", tone: "blue" as StatusTone },
          { label: "美国 · 架构", status: "已分析", tone: "blue" as StatusTone },
          { label: "西班牙 · 扩张", status: "审查中", tone: "red" as StatusTone },
        ],
      },
    },
    {
      tab: "公司",
      title: "您的企业\n所需架构",
      text: "根据您的合伙人、业务运营和国际增长计划，合理安排控股公司、子公司和各类公司。",
      card: {
        title: "公司架构",
        number: "03",
        rows: [
          { label: "国际控股公司", status: "已设计", tone: "blue" as StatusTone },
          { label: "各国子公司", status: "已设计", tone: "blue" as StatusTone },
          { label: "公司治理", status: "已明确", tone: "blue" as StatusTone },
        ],
      },
    },
    {
      tab: "财富",
      title: "守护您的\n财富",
      text: "我们为个人和家庭资产搭建架构，使其免受在多个国家经营所特有的风险。",
      card: {
        title: "资产保护",
        number: "04",
        rows: [
          { label: "个人资产", status: "已保护", tone: "ink" as StatusTone },
          { label: "家族财富", status: "已规划", tone: "ink" as StatusTone },
          { label: "传承计划", status: "已就绪", tone: "ink" as StatusTone },
        ],
      },
    },
  ],
  note: "先诊断，后架构——绝不颠倒。",
  stats: [
    { value: "4", label: "每个案件分析的\n领域数量" },
    { value: "100%", label: "的案件始于\n全面诊断" },
    { value: "MX·US·ES", label: "墨西哥、美国与西班牙\n同一视角统筹" },
  ],
};

export const compliance = {
  /** Anchor used by the footer ("Commitments" → /zh/enfoque#commitments). */
  id: "commitments",
  eyebrow: { label: "我们的承诺", icon: shieldIcon, tone: "mint" as const },
  title: "我们如何对待\n",
  titleMuted: "每个案件",
  description: "从首次咨询到对架构的持续跟进，您可以期待 Salguero Law 提供以下服务。",
  items: [
    { title: "先诊断，后行动", text: "在审查法律、税务、公司和财富层面之前，我们不提出任何架构。" },
    { title: "量身定制的方案", text: "每位客户都会根据其业务和所在国家获得个性化的解决方案。" },
    { title: "符合法规", text: "我们设计的架构高效且符合现行国际法规。" },
    { title: "跨学科团队", text: "律师与税务顾问在同一案件中协同合作。" },
    { title: "保密", text: "您提供的信息在所有阶段均以保密方式处理。" },
    { title: "持续陪伴", text: "我们持续跟进您的架构及其受到的法规变化影响。" },
  ],
};

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "常见问题", icon: eyebrowIcons.question, tone: "lime" },
    title: "方法\n",
    titleMuted: "常见问题",
    description: "在预约咨询之前，了解我们方法的核心要点。",
  },
  items: [
    {
      question: "你们的方法有何不同？",
      answer: "我们不止于在海外注册公司。在设计任何架构之前，我们会全面分析您的法律、税务、公司及财富状况。",
    },
    {
      question: "方案是否为量身定制？",
      answer: "是的。每个架构都根据您的业务、当前及目标国家——墨西哥、美国、西班牙或其他国家——以及您的财富目标进行设计。",
    },
    {
      question: "你们是否遵循国际法规？",
      answer: "是的。架构设计符合现行国际法规；如适用，还会结合我们合作网络的专业意见。",
    },
    {
      question: "诊断之后会发生什么？",
      answer: "我们会提出建议的架构；如果您决定推进，我们将负责实施：公司注册、国际银行开户及后续跟进。",
    },
    {
      question: "你们如何保护我的信息？",
      answer: "每个案件均以保密方式处理。您的信息仅用于分析和设计您的架构。",
    },
  ],
};
