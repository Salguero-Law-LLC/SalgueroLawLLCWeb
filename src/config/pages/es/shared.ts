/**
 * Content shared by several pages (closing call-to-action band).
 */
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";

export const ctaBand = {
  eyebrow: { label: "Empecemos", icon: eyebrowIcons.s, tone: "mint" as const },
  title: "Tu próximo paso internacional,\ncon un plan claro.",
  description: "Agenda una consulta y revisemos tu situación jurídica, fiscal, corporativa y patrimonial antes de diseñar cualquier estructura.",
  primary: { label: "Agendar consulta", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo in src/assets/images. */
  image: "/images/shared/cta-background.png",
};
