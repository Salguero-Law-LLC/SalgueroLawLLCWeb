/**
 * 服务页面内容（路由 “/zh/services”）。
 * ------------------------------------------------------------
 * 服务页面上的所有文字、数字和图片都存放在此文件中。
 * 修改对应数值即可，src/components/platform/ 中的组件负责渲染。
 * 图片路径对应 src/assets/images 中的文件（通过 getImage() 渲染）。
 * 客户评价中的姓名均为占位示例——请替换为真实客户。
 */
import { getSite } from "@/i18n/site";
import { channelIcons, eyebrowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";
import type { FeatureArt, Job, Tone } from "@/config/pages/types";

const siteConfig = getSite("zh-CN");

/** 额外的标题小图标（28×28 网格，仅描边）：四个方块。 */
const gridIcon =
  "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z";

const img = (file: string) => `/images/platform/${file}`;

export const meta = {
  title: "服务",
  description:
    "国际税务规划、企业国际化、公司设立、公司架构与控股架构、财富架构规划及国际银行服务。",
};

/* ------------------------------------------------------------------ Hero */

export const hero = {
  /** 设计稿中的换行使用 “\n”。 */
  title: "税务、架构设计\n与国际扩张",
  description:
    "为希望拓展国际业务、在法律支持下优化运营的企业家、投资者和专业人士提供战略解决方案。",
  cta: { label: "预约咨询", href: siteConfig.cta.href },
  image: img("hero-front-desk.avif"),
};

/* ---------------------------------------------------------- How it works */

export const howItWorks = {
  id: "process",
  heading: {
    eyebrow: { label: "工作流程", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "每项架构，我们都这样设计。\n",
    titleMuted: "循序渐进，透明无忧。",
    description:
      "每个案例都始于一次全面的诊断。您可以只选择一项服务，也可以与我们的团队共同搭建完整架构。",
  },
  /** 流程标签页的无障碍名称。 */
  tabsLabel: "流程阶段",
  /** 每个面板右上角的标签。 */
  status: "每个案例皆是",
  jobs: [
    {
      id: "answer",
      number: "01",
      label: "诊断",
      title: "了解您的现状。",
      description: "我们分析您公司在法律、税务、公司治理及财富方面的现状，以及您的扩张目标。",
    },
    {
      id: "schedule",
      number: "02",
      label: "设计",
      title: "比较不同司法辖区与架构。",
      description: "我们为您呈现墨西哥、美国和西班牙的备选方案，并说明其税务与法律影响。",
    },
    {
      id: "verify",
      number: "03",
      label: "实施",
      title: "完成设立，投入运营。",
      description: "我们设立公司、整理文件，并协调您所需的国际银行服务。",
    },
    {
      id: "follow-up",
      number: "04",
      label: "陪伴",
      title: "持续跟进您的运营。",
      description: "随着法规变化和国际业务迈入新的增长阶段，我们持续更新您的架构。",
    },
  ] satisfies Job[],

  /** 01 诊断——联系渠道与正在分析的案例。 */
  answer: {
    channels: ["咨询", "视频通话", "邮件"],
    live: "进行中",
    listTitle: "正在分析的案例",
    listCount: "3 个进行中的案例 · 0 个等待中",
    conversations: [
      { title: "客户 · 墨西哥城", detail: "计划拓展至美国", status: "分析中", avatar: img("avatar-maya.png") },
      { title: "投资者 · 西班牙", detail: "审核其税务架构", status: "已回复", avatar: img("avatar-daniel.png") },
      { title: "创业者 · 美国", detail: "为其业务搭建控股公司", status: "已预约", avatar: img("avatar-ana.png") },
    ],
  },

  /** 02 设计——工作日程。 */
  schedule: {
    calendarTitle: "日程表 · 11 月 16 日当周",
    calendarAvatar: img("avatar-dr-patel-sm.jpg"),
    synced: "计划已同步",
    days: ["周一", "周二", "周三", "周四", "周五"],
    times: ["9:00", "9:30", "10:00", "10:30", "11:00"],
    /** 每天一个字符串，每个时间段一个字母：“-” 已占用，“o” 可预约，“x” 已预订。 */
    slots: ["-o--o", "o--o-", "--o--", "-o-xo", "o--o-"],
    quote: "“周四上午我可以。”",
    quoteAvatar: img("avatar-maya-2.jpg"),
    booking: {
      title: "客户 · 架构设计会议",
      detail: "11 月 19 日（周四）· 10:30 · Salguero Law 团队",
      status: "已预约",
      avatar: img("avatar-maya-2.jpg"),
    },
    confirmation: "确认信息已发送至您的邮箱",
  },

  /** 03 实施——案例核对清单。 */
  verify: {
    patient: "墨西哥案例 · 新业务",
    plan: "公司设立与税务架构",
    avatar: img("avatar-daniel-2.jpg"),
    status: "已验证",
    rows: [
      { label: "法律状况", value: "已审核" },
      { label: "税务负担", value: "已优化" },
      { label: "公司架构", value: "已设计" },
      { label: "财富风险", value: "已覆盖" },
      { label: "设立文件", value: "办理中" },
    ],
    timer: "进度于 48 小时内更新",
    api: { label: "法律税务团队", status: "200 OK" },
    note: "客户进度摘要",
  },

  /** 04 陪伴——里程碑与客户沟通渠道。 */
  followUp: {
    events: [
      {
        when: "提前 48 小时",
        title: "会议提醒",
        detail: "“我们周四 10:30 见，请确认出席。”",
        status: "已发送",
        tone: "blue" as Tone,
        avatar: img("avatar-maya-2.jpg"),
      },
      {
        when: "客户已确认",
        title: "会议已预约",
        detail: "已通过邮件确认",
        status: "已确认",
        tone: "green" as Tone,
        avatar: img("avatar-maya-2.jpg"),
      },
      {
        when: "里程碑已完成",
        title: "公司已设立",
        detail: "注册于 4 天内完成",
        status: "已完成",
        tone: "violet" as Tone,
        avatar: img("avatar-ana-2.jpg"),
      },
      {
        when: "后续跟进",
        title: "季度复核",
        detail: "“业务进展如何？” · 已安排复核",
        status: "已安排",
        tone: "grey" as Tone,
        avatar: img("avatar-daniel-2.jpg"),
      },
    ],
    phone: {
      sender: "Salguero Law",
      message: "周四 10:30 见。请回复“是”确认。",
      reply: "是",
      confirmation: "已确认 ✓",
    },
  },
};

/* --------------------------------------------------------------- Services */

export const features = {
  heading: {
    eyebrow: { label: "服务", icon: gridIcon, tone: "violet" as const },
    title: "六大服务领域",
    description: "各项服务相互衔接，让您的整体架构协同运作。",
  },
  items: [
    {
      art: "records" as FeatureArt,
      title: "国际税务规划",
      description: "通过符合国际法规的架构，优化您的税务负担。",
      background: "#d6d7ea",
    },
    {
      art: "language" as FeatureArt,
      title: "企业国际化",
      description: "帮助您的企业进入新国家，建立合规有序的法律与税务架构。",
      background: "#d6d7ea",
    },
    {
      art: "handoff" as FeatureArt,
      title: "公司设立",
      description: "在美国及其他司法辖区设立公司，即刻投入运营。",
      background: "#e6e7f4",
    },
    {
      art: "calls" as FeatureArt,
      title: "公司架构与控股架构",
      description: "设计高效透明的控股架构与国际架构。",
      background: "#fbf6e4",
    },
    {
      art: "rules" as FeatureArt,
      title: "财富架构规划",
      description: "通过量身定制的架构保护个人与家庭资产。",
      background: "#f1f2f4",
    },
    {
      art: "safety" as FeatureArt,
      title: "国际银行服务",
      description: "为账户开立及高效的国际银行运作提供咨询。",
      background: "#f5f3ee",
    },
  ],
  /** 卡片小插图中的文字。 */
  art: {
    records: {
      record: "税务档案",
      person: { name: "税务团队", detail: "年度复核", avatar: img("avatar-call-2.png") },
      notes: "案例备注",
    },
    language: { badge: "MX", quote: "“您希望先在哪个国家开展业务？”", detail: "墨西哥 · 美国 · 西班牙" },
    handoff: {
      person: { name: "公司团队", detail: "特拉华州公司设立", avatar: img("avatar-call-3.png") },
      summary: "案卷已交付",
      status: "进行中",
    },
    calls: {
      title: "近期案例",
      rows: [
        { name: "墨西哥–美国控股架构", status: "已设计", tone: "blue" as Tone, avatar: img("avatar-call-1.png") },
        { name: "西班牙扩张 新业务", status: "进行中", tone: "blue" as Tone, avatar: img("avatar-call-2.png") },
        { name: "税务重组 复核", status: "已转介", tone: "green" as Tone, avatar: img("avatar-call-3.png") },
      ],
    },
    rules: {
      /** 5 列 × 6 行：“o” 可预约，“-” 已占用，“x” 已取消。 */
      slots: ["ooooo", "-oooo", "o-ooo", "oxooo", "ooo-o", "ooooo"],
      cancelled: "×",
      person: { name: "墨西哥客户", detail: "家族财富", avatar: img("avatar-maya.png") },
      badge: "+1 个生效架构",
    },
    safety: { quote: "“我需要为我的控股公司开立账户”", title: "银行团队", detail: "现已接通" },
  },
};

/* ---------------------------------------------------------- Jurisdictions */

export const integrations = {
  /** 页脚链接 “/zh/services#jurisdictions” 使用的锚点。 */
  id: "jurisdictions",
  heading: {
    eyebrow: { label: "司法辖区", icon: gridIcon, tone: "violet" as const },
    title: "我们的业务覆盖\n",
    titleMuted: "墨西哥、美国与西班牙",
    description: "此外，我们还通过国际合作伙伴网络，在其他司法辖区设立公司。",
  },
  /** 标识列表的无障碍名称。 */
  listLabel: "司法辖区与合作伙伴网络",
  /** 两行：第一行向左滚动，第二行向右滚动。列表可编辑。 */
  rows: [
    [
      { name: "墨西哥", category: "运营国家", color: "#272856" },
      { name: "美国", category: "事务所所在地", color: "#272856" },
      { name: "西班牙", category: "运营国家", color: "#d6d7ea" },
      { name: "拉丁美洲", category: "合作伙伴网络", color: "#e6e7f4" },
      { name: "欧洲", category: "合作伙伴网络", color: "#d6d7ea" },
      { name: "其他司法辖区", category: "通过合作伙伴设立", color: "#272856" },
    ],
    [
      { name: "特拉华州", category: "美国公司设立", color: "#272856" },
      { name: "佛罗里达州", category: "美国公司设立", color: "#d6d7ea" },
      { name: "德克萨斯州", category: "美国运营", color: "#e6e7f4" },
      { name: "马德里", category: "西班牙扩张", color: "#d6d7ea" },
      { name: "巴塞罗那", category: "西班牙扩张", color: "#272856" },
      { name: "墨西哥城", category: "墨西哥运营", color: "#272856" },
    ],
  ],
  /** 滚动行每秒移动的像素数。 */
  speed: 40,
};

/* ----------------------------------------------------------------- Setup */

export const setup = {
  heading: {
    eyebrow: { label: "开始", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "您的项目由此开始\n",
    titleMuted: "分三步",
  },
  steps: [
    {
      number: "01",
      when: "第 1 天",
      title: "预约咨询",
      description: "告诉我们您目前在哪些国家运营，以及希望向哪里拓展：墨西哥、美国、西班牙或其他司法辖区。",
    },
    {
      number: "02",
      when: "第 1 周",
      title: "获取诊断方案",
      description: "我们分析法律、税务、公司及财富层面，并为您呈现推荐架构。",
    },
    {
      number: "03",
      when: "启动阶段",
      title: "实施并全程跟进",
      description: "我们完成公司设立、协调银行事宜，并持续跟进您的国际业务。",
    },
  ],
};

/* -------------------------------------------------------------- Channels */

export const channels = {
  heading: {
    eyebrow: { label: "沟通渠道", icon: gridIcon, tone: "violet" as const },
    title: "一个团队，\n",
    titleMuted: "覆盖所有渠道",
    description: "我们通过电话、视频通话、邮件及文档管理开展工作，对每个案例坚持同一标准。",
  },
  items: [
    {
      icon: "phone" as keyof typeof channelIcons,
      title: "电话或视频通话",
      description: "无论您身在何处，均可与法律税务团队会谈。",
      background: "#d6d7ea",
    },
    {
      icon: "text" as keyof typeof channelIcons,
      title: "即时消息",
      description: "快速答复您案例的进展情况。",
      background: "#d6d7ea",
    },
    {
      icon: "web" as keyof typeof channelIcons,
      title: "客户门户",
      description: "文档与架构状态集中一处。",
      background: "#e6e7f4",
    },
    {
      icon: "fax" as keyof typeof channelIcons,
      title: "文档管理",
      description: "合同、会议记录及案卷整理有序并完成签署。",
      background: "#fbf6e4",
    },
  ],
};

/* ---------------------------------------------------------- Testimonials */

export const testimonials = {
  heading: {
    eyebrow: { label: "成果", icon: eyebrowIcons.s, tone: "sky" as const },
    title: "客户的认可",
  },
  items: [
    {
      quote: "“他们不只是设立了公司：在推荐架构之前，还审查了税务、银行及风险因素。”",
      name: "企业家客户",
      role: "墨西哥–美国业务 — 示例姓名",
      avatar: img("testimonial-lena-ortiz.jpg"),
    },
    {
      quote: "“终于有一家事务所能够同时兼顾税务与法律。西班牙扩张从第一天起就井然有序。”",
      name: "投资者客户",
      role: "西班牙扩张 — 示例姓名",
      avatar: img("testimonial-rosa-delgado.jpg"),
    },
    {
      quote: "“整个团队都清楚了解控股架构。我们知道每个国家放什么、为什么这样安排。”",
      name: "运营总监",
      role: "国际控股架构 — 示例姓名",
      avatar: img("testimonial-mark-ellison.jpg"),
    },
  ],
};

/* ------------------------------------------------------------------- FAQ */

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "服务\n",
    titleMuted: "常见问题",
    description: "我们做什么、在哪些国家运营，以及您的架构如何整合。",
  },
  items: [
    {
      question: "初步诊断包含哪些内容？",
      answer: "我们审查您在法律、税务、公司及财富方面的状况，以及您目前的运营地，并据此设计推荐架构。",
    },
    {
      question: "你们可以在美国设立公司吗？",
      answer: "可以。我们在美国及其他司法辖区设立公司，并协调各实体的后续运营。",
    },
    {
      question: "你们在哪些国家开展业务？",
      answer: "我们在墨西哥、美国和西班牙开展业务，在美国设有实体机构，并拥有覆盖其他司法辖区的合作伙伴网络。",
    },
    {
      question: "你们提供国际银行方面的咨询吗？",
      answer: "是的，这是整体架构的一部分：我们协助您为公司或控股实体开立并运作国际账户。",
    },
    {
      question: "你们服务在多个国家开展业务的客户吗？",
      answer: "是的。我们的许多客户在墨西哥、美国与西班牙之间开展业务；我们在设计架构时会充分考虑这种跨国运营。",
    },
    {
      question: "如何开始？",
      answer: "预约咨询。我们将审查您的案例，并确定您需要单一服务还是完整架构。",
    },
  ],
};
