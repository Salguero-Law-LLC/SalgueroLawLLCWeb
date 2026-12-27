/**
 * Content shared by several pages (closing call-to-action band).
 */
import { getSite } from "@/i18n/site";
import { eyebrowIcons } from "@/config/pages/shared";

const siteConfig = getSite("zh-CN");

export const ctaBand = {
  eyebrow: { label: "让我们开始吧", icon: eyebrowIcons.s, tone: "mint" as const },
  title: "您的下一个国际化步骤，\n有清晰的规划。",
  description: "预约咨询，让我们在设计任何架构之前，先审视您的法律、税务、公司及财富状况。",
  primary: { label: "预约咨询", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo in src/assets/images. */
  image: "/images/shared/cta-background.png",
};
