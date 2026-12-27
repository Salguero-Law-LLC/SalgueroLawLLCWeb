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

const siteConfig = getSite("zh-CN");

export const hero = {
  /** The heading is split in two lines; the animated waveform sits between "titleStart" and "titleEnd". */
  titleStart: "全球业务，",
  titleEnd: "架构有道",
  titleLine2: "法律与税务清晰可依",
  description:
    "一家立足美国的律师事务所，协助企业家、投资者和专业人士推动业务国际化、优化税务负担，并高效搭建运营架构。",
  primary: { label: "预约咨询", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo (src/assets/images). */
  image: "/images/home/hero-background.png",

  /** The flow diagram under the buttons (desktop and tablet). */
  flow: {
    label: "我们如何一步步处理您的案件",
    note: "设立之前\n进行全面诊断",
    inputs: [
      { label: "您现有的企业", icon: flowIcons.phone },
      { label: "目标与国家/地区", icon: flowIcons.chat },
      { label: "文件资料", icon: flowIcons.fax },
    ],
    steps: [
      { label: "分析您的案件", icon: flowIcons.plusCircle },
      { label: "设计架构方案", icon: flowIcons.calendar },
      { label: "实施并持续跟进", icon: flowIcons.check },
    ],
    outputs: [
      { label: "税务架构", icon: flowIcons.calendar },
      { label: "公司架构", icon: flowIcons.chart },
      { label: "资产保护", icon: flowIcons.inbox },
    ],
    call: {
      name: "Salguero Law",
      status: "正在分析您的案件",
      live: "实时",
      message: "我们全面审查您的法律、税务、公司及资产状况，为您量身设计解决方案。",
      replies: ["预约分析", "查看服务"],
    },
  },
};

/** "360°" section: big number in the middle, photos and mini cards around it. */
export const resolved = {
  stat: "360°",
  title: "从全面审视现状，到提出架构方案",
  description: "我们不止于注册公司：而是对您的案件进行全面分析，设计高效且符合国际法规的解决方案。",
  /** Photos around the number (decorative, so no alt text needed). */
  photos: {
    reader: "/images/home/triunfo_empresarial.jpg",
    family: "/images/home/hombre_de_negocios.jpg",
    corridor: "/images/home/business.jpg",
    hands: "/images/home/empresas.jpg",
  },
  callLog: {
    name: "初步诊断",
    time: "第 1 步",
    rows: [
      { label: "税务审查", time: "已完成" },
      { label: "拟定架构", time: "审核中" },
    ],
  },
  insurance: {
    title: "资产审查…",
    date: "今天",
    badge: "已验证",
    plan: "控股与公司",
    member: "档案 ··· 4471",
    status: "有效",
  },
  weekly: {
    title: "您的案件摘要…",
    rows: [
      { label: "已分析领域", value: "4", accent: true },
      { label: "已评估司法辖区", value: "墨西哥 · 美国 · 西班牙", accent: true },
      { label: "可选服务", value: "6 项", accent: true },
      { label: "待您配合事项", value: "1", accent: false },
    ],
  },
  refill: { title: "架构方案已提交审核", meta: "您的案件 · 今天" },
};

/** "Results" band: testimonial + four numbers on the navy gradient. */
export const results = {
  eyebrow: { label: "成果", icon: eyebrowIcons.s, tone: "white" as const },
  title: "精心设计的架构\n",
  titleMuted: "能为您的企业带来什么",
  quote: {
    /** The quote is split in three parts; `highlight` is shown in gold. */
    before: "“在 Salguero Law，",
    highlight: "我们在设立之前先全面分析",
    after: "：法律、税务、公司及资产层面，然后才着手设计。这就是我们的不同之处。”",
    name: "Joann Salguero",
    role: "Salguero Law 首席执行官兼创始人",
    image: "/images/home/Joann-Salguero-Guerro.png",
    imageAlt: "企业客户肖像",
  },
  /** Numbers count up when they scroll into view (prefix and suffix are kept). */
  stats: [
    { value: "6", label: "专业服务线", count: true },
    { value: "4", label: "每个案件分析的领域", count: true },
    { value: "3", label: "覆盖的司法辖区", count: true },
    { value: "360°", label: "对您业务的\n全面视角", count: false },
  ],
};

/** "How it works": four jobs, switched by tabs (and by scrolling on desktop). */
export const jobs = {
  eyebrow: { label: "我们的工作方式", icon: eyebrowIcons.s, tone: "sky" as const },
  title: "清晰的方法，\n",
  titleMuted: "贯穿始终。",
  description:
    "缺乏前期诊断的国际化往往代价高昂。我们可以从单一服务线入手，也可以为您设计完整架构。",
  live: "从第一次咨询开始",
  tabsLabel: "Salguero Law 方法论的各个阶段",
  items: [
    {
      id: "answer",
      label: "诊断",
      title: "了解您的起点。",
      description: "我们审查您的法律、税务、公司及资产状况，以及您目前的运营地：墨西哥、美国或西班牙。",
    },
    {
      id: "schedule",
      label: "设计",
      title: "量身定制的架构。",
      description: "我们比较不同司法辖区，设计符合国际法规的税务与公司架构。",
    },
    {
      id: "verify",
      label: "实施",
      title: "有序设立与运营。",
      description: "我们注册公司、协调国际银行开户，让您的业务具备成长的条件。",
    },
    {
      id: "follow-up",
      label: "陪伴",
      title: "持续跟进。",
      description: "我们持续跟进合规义务、法规变化以及您国际扩张的各个新阶段。",
    },
  ],

  /** Mock-up content for each job (illustrations built in HTML/CSS). */
  answer: {
    channels: ["咨询", "视频通话", "邮件"],
    live: "进行中",
    header: { title: "客户沟通", meta: "3 个进行中的案件 · 0 个等待中" },
    conversations: [
      { name: "通话 · 墨西哥客户", text: "希望拓展至美国", status: "分析中", avatar: "/images/home/avatar-maya-call.png" },
      { name: "邮件 · 投资者", text: "审查其税务架构", status: "已回复", avatar: "/images/home/avatar-daniel-text.png" },
      { name: "视频通话 · 创业者", text: "国际控股", status: "已预约", avatar: "/images/home/avatar-ana-chat.png" },
    ],
  },
  schedule: {
    calendar: "日程 · 11月16日当周",
    doctorAvatar: "/images/home/avatar-dr-patel.jpg",
    synced: "计划已同步",
    days: ["周一", "周二", "周三", "周四", "周五"],
    times: ["9:00", "9:30", "10:00", "10:30", "11:00"],
    /** Slot state per day and time: 0 = taken, 1 = open, 2 = just booked. */
    slots: [
      [0, 1, 0, 0, 1],
      [1, 0, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 2, 1],
      [1, 0, 0, 1, 0],
    ],
    quote: "“周四上午我可以。”",
    booked: { title: "客户 · 架构设计会谈", meta: "11月19日（周四）· 10:30 · Salguero Law 团队", status: "已预约" },
    sms: "确认信息已发送至您的邮箱",
    patientAvatar: "/images/home/avatar-maya.jpg",
  },
  verify: {
    patient: { name: "墨西哥案件 · 新业务", plan: "税务与公司审查", status: "已验证", avatar: "/images/home/avatar-daniel.jpg" },
    rows: [
      { label: "法律状况", value: "已审查" },
      { label: "税务负担", value: "可优化" },
      { label: "现有架构", value: "已记录" },
      { label: "资产风险", value: "已评估" },
      { label: "拟议司法辖区", value: "墨西哥 · 美国 · 西班牙" },
    ],
    timer: "48 小时内完成初步审查",
    payer: { label: "法律与税务团队", status: "200 OK" },
    note: "摘要已与客户共享",
  },
  followUp: {
    timeline: [
      { tag: "提前 48 小时", title: "会谈提醒", text: "“我们周四 10:30 见，请确认出席。”", status: "已发送", tone: "blue" as PillTone, avatar: "/images/home/avatar-maya.jpg" },
      { tag: "客户已确认", title: "会谈已预约", text: "已通过邮件确认", status: "已确认", tone: "mint" as PillTone, avatar: "/images/home/avatar-maya.jpg" },
      { tag: "里程碑已完成", title: "公司已注册", text: "客户 4 天内完成注册", status: "已完成", tone: "violet" as PillTone, avatar: "/images/home/avatar-ana.jpg" },
      { tag: "持续跟进", title: "季度审查", text: "“业务进展如何？” · 已安排审查", status: "已排期", tone: "grey" as PillTone, avatar: "/images/home/avatar-daniel.jpg" },
    ],
    phone: {
      sender: "Salguero Law",
      incoming: "我们周四 10:30 见，回复“是”确认。",
      reply: "是",
      confirmed: "已确认 ✓",
    },
  },
};

/** "Built for how clinics work": six feature cards, each with a small mock-up. */
export const platform = {
  eyebrow: {
    label: "服务",
    icon: "M8.87 8.87h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z",
    tone: "violet" as const,
  },
  title: "六大服务线，一个团队",
  description: "助力您的企业在各国实现税务高效、法律有保障的战略解决方案。",
  /** Card order = grid order (left to right, top to bottom). */
  cards: {
    records: {
      title: "国际税务规划",
      description: "在现行法规范围内优化您的税务负担。",
      record: "税务档案",
      doctor: { name: "税务团队", time: "年度审查", avatar: "/images/home/pexels-pavel-danilyuk-8112138.jpg" },
      notes: "案件备注",
    },
    language: {
      title: "企业国际化",
      description: "以稳固的法律架构助力您的业务拓展新市场。",
      code: "中文",
      quote: "“您希望先进入哪个国家？”",
      meta: "墨西哥 · 美国 · 西班牙",
    },
    handoff: {
      title: "公司设立",
      description: "我们在美国及其他司法辖区注册公司，让您即开即营。",
      person: { name: "公司团队", topic: "特拉华州", avatar: "/images/home/pexels-mart-production-7255424.jpg" },
      summary: "档案已交付",
      status: "进行中",
    },
    log: {
      title: "公司架构与控股",
      description: "我们设计有序、高效的国际控股与公司架构。",
      heading: "近期案件",
      calls: [
        { name: "墨美控股", topic: "架构", status: "已设计", transferred: false, avatar: "/images/home/avatar-maya-small.png" },
        { name: "西班牙业务", topic: "扩张", status: "进行中", transferred: false, avatar: "/images/home/avatar-daniel-small.png" },
        { name: "税务重组", topic: "审查", status: "已转介", transferred: true, avatar: "/images/home/avatar-tom.png" },
      ],
    },
    rules: {
      title: "资产架构设计",
      description: "以契合您目标的架构守护您的资产。",
      filled: "+1 个有效架构",
      doctor: { name: "墨西哥客户", time: "家族资产", avatar: "/images/home/pexels-tima-miroshnichenko-7567302.jpg" },
    },
    safety: {
      title: "国际银行",
      description: "我们为您提供高效使用国际银行服务的建议。",
      quote: "“我需要为我的控股公司开立账户”",
      line: { name: "银行团队", status: "当前在线" },
    },
  },
};

/** "Security": four steps (tabs) with a card each, then three numbers. */
export const security = {
  eyebrow: {
    label: "方法",
    icon: "M11.78 13.95l1.64 1.64 2.95-3.11M13.99 8.05l5.33 2.05v3.69c0 3.12-2.29 5.25-5.33 6.15-3.03-.9-5.33-3.03-5.33-6.15V10.1l5.33-2.05Z",
    tone: "white" as const,
  },
  title: "每个案件都进行全面分析。\n",
  titleAccent: "四个视角，一个方案。",
  tabsLabel: "Salguero Law 分析的四大领域",
  cta: { label: "预约咨询", href: siteConfig.cta.href },
  steps: [
    {
      label: "法律",
      title: "法律保障\n自始而终",
      description: "在设立或重组任何业务之前，我们审查合同、义务与法律风险。",
      card: {
        title: "法律审查",
        number: "",
        rows: [
          { label: "合同与章程", status: "已审查", blocked: false },
          { label: "各国合规义务", status: "已审查", blocked: false },
          { label: "法律风险", status: "已梳理", blocked: false },
        ],
      },
    },
    {
      label: "税务",
      title: "税务负担\n尽在掌控",
      description: "我们分析税负与税收协定对您业务的影响，设计税务高效的架构。",
      card: {
        title: "税务审查",
        number: "02",
        rows: [
          { label: "墨西哥 · 本地业务", status: "已分析", blocked: false },
          { label: "美国 · 架构", status: "已分析", blocked: false },
          { label: "西班牙 · 扩张", status: "待处理", blocked: true },
        ],
      },
    },
    {
      label: "公司架构",
      title: "您的企业\n所需的架构",
      description: "根据您的目标、合伙人与运营国家设计控股公司、子公司及各类公司。",
      card: {
        title: "公司架构",
        number: "03",
        rows: [
          { label: "国际控股", status: "已设计", blocked: false },
          { label: "各国子公司", status: "已设计", blocked: false },
          { label: "公司治理", status: "已确定", blocked: false },
        ],
      },
    },
    {
      label: "资产保护",
      title: "守护您的\n资产",
      description: "我们有序地搭建资产与业务架构，保护个人与家族财富。",
      card: {
        title: "资产保护",
        number: "04",
        rows: [
          { label: "个人资产", status: "已保护", blocked: false },
          { label: "家族财富", status: "已架构", blocked: false },
          { label: "传承计划", status: "已就绪", blocked: false },
        ],
      },
    },
  ],
  statsLabel: "每个阶段均恪守保密与合规。",
  stats: [
    { value: "4", label: "每个案件分析的领域", count: true },
    { value: "100%", label: "在诊断后再推进的案件", count: false },
    { value: "墨·美·西", label: "覆盖的运营国家", count: false },
  ],
};

/** FAQ (shared Faq component; also used for the FAQPage JSON-LD). */
export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "常见问题", icon: eyebrowIcons.question, tone: "lime" },
    title: "常见\n",
    titleMuted: "问题",
    description: "关于我们的服务、方法论及合作伙伴计划的直接解答。",
  },
  items: [
    {
      question: "你们在哪些国家开展业务？",
      answer: "我们立足美国，业务覆盖墨西哥、美国和西班牙，并根据具体案件在其他司法辖区注册公司。",
    },
    {
      question: "你们只做公司注册吗？",
      answer: "不是。我们会全面分析每位客户的法律、税务、公司及资产状况，量身设计高效、个性化的解决方案。",
    },
    {
      question: "你们具体提供哪些服务？",
      answer: "国际税务规划、企业国际化、公司设立、公司架构与控股、资产架构设计以及国际银行服务。",
    },
    {
      question: "你们如何保护我的案件信息？",
      answer: "每个案件均严格保密。在提出任何架构方案之前，我们都会对您的信息进行全面分析。",
    },
    {
      question: "我该如何开始？",
      answer: "预约咨询：我们会审查您的现状并确定下一步，无论是单一服务线还是完整架构。",
    },
    {
      question: "什么是推荐合作伙伴计划？",
      answer: "您可以向您的客户或人脉推荐我们的服务，每项实际签约并付款的服务可获得 5% 的佣金。其余事务均由我们处理。",
    },
  ],
};
