/**
 * Consulta page content (route "/zh/consulta").
 * ------------------------------------------------------------
 * The form validates in the browser and posts to /api/contacto
 * (functions/api/contacto.ts), which emails the request through Resend.
 * Partner applications (Referral Partner Program) arrive through the same form.
 */
export const consultation = {
  seo: {
    title: "预约咨询",
    description: "与 Salguero Law 预约咨询，一起审视您的法律、税务、公司及财富状况。您也可以在此申请加入推荐合作伙伴计划。",
  },
  title: "一起规划您的下一个\n",
  titleMuted: "国际化阶段",
  description: "与我们的团队通话，聊聊您的企业、目前的经营地点以及未来的增长方向。如果您希望成为合作伙伴，请在留言中注明。",
  benefits: ["全面分析您的法律、税务、公司及财富状况", "比较不同司法辖区：墨西哥、美国与西班牙", "明确下一步行动，无需任何承诺"],
  logos: {
    title: "我们服务的对象",
    /** Sample audience names shown as text badges – replace with your customers. */
    items: ["企业家", "投资者", "专业人士", "家族办公室", "初创企业", "控股公司", "企业高管", "顾问"],
  },
  form: {
    title: "预约您的咨询",
    description: "我们将在一个工作日内回复。",
    fields: {
      name: { label: "姓名", placeholder: "您的姓名", error: "请输入您的姓名。" },
      email: { label: "工作邮箱", placeholder: "name@company.com", error: "请输入有效的电子邮箱地址。" },
      company: { label: "公司或业务", placeholder: "您的公司名称或业务内容", error: "请输入您的公司或业务。" },
      phone: { label: "电话", placeholder: "+86 138 0000 0000", error: "请输入有效的电话号码。" },
      locations: {
        label: "您在何处经营或计划在何处经营？",
        placeholder: "请选择",
        options: ["墨西哥", "美国", "西班牙", "墨西哥和美国", "多个国家"],
        error: "请选择您的经营地点。",
      },
      message: { label: "留言（选填）", placeholder: "请介绍您的情况，或说明您是否有意作为合作伙伴推荐客户……" },
    },
    submit: "提交申请",
    sending: "发送中…",
    errorSummary: "请检查标记的字段。",
    submitError: "我们未能发送您的申请。请重试，或发送邮件至 contacto@salguerolaw.com。",
    success: {
      title: "感谢您——您的申请已收到",
      description: "我们将在一个工作日内与您联系，安排最适合您的通话时间。",
      again: "再次提交申请",
    },
  },
};
