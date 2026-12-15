/**
 * Content shared by several pages: the closing call-to-action band
 * (above the footer on every page) and the eyebrow icons.
 */
import { siteConfig } from "@/config/site";

/**
 * Icons for the small eyebrow tiles (SVG path data on a 28×28 grid, stroke only).
 * Add your own: draw a 28px icon, copy the `d` of its paths here.
 */
export const eyebrowIcons = {
  s: "M18.2 10.2C18.2 9.2 16.6 8.7 14 8.7C11.3 8.7 9.5 9.8 9.5 11.6C9.5 13.3 11.2 14.1 14 14.1C16.8 14.1 18.5 14.9 18.5 16.6C18.5 18.4 16.7 19.3 14 19.3C11.4 19.3 9.8 18.8 9.8 17.8",
  question: "M11.54 11.571c0-2.296 4.92-2.296 4.92.164 0 1.804-2.46 1.968-2.46 3.772M14 17.803v.328",
  grid: "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z",
} as const;

/** Play icon used in "Live Demo" buttons (18×18). */
export const playIcon = {
  circle: "M9 .625a8.375 8.375 0 1 1 0 16.75A8.375 8.375 0 0 1 9 .625Z",
  triangle: "M12.224 9 7.364 11.806V6.194L12.224 9Z",
};

export const ctaBand = {
  eyebrow: { label: "Empecemos", icon: eyebrowIcons.s, tone: "mint" as const },
  title: "Tu próximo paso internacional,\ncon un plan claro.",
  description: "Agenda una consulta y revisemos tu situación jurídica, fiscal, corporativa y patrimonial antes de diseñar cualquier estructura.",
  primary: { label: "Agendar consulta", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo in src/assets/images. */
  image: "/images/shared/cta-background.png",
};
