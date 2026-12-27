/**
 * Content shared by several pages (closing call-to-action band).
 */
import { getSite } from "@/i18n/site";
import { eyebrowIcons } from "@/config/pages/shared";

const siteConfig = getSite("en");

export const ctaBand = {
  eyebrow: { label: "Let's get started", icon: eyebrowIcons.s, tone: "mint" as const },
  title: "Your next international step,\nwith a clear plan.",
  description: "Book a consultation and let's review your legal, tax, corporate and wealth situation before designing any structure.",
  primary: { label: "Book a consultation", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
  /** Background photo in src/assets/images. */
  image: "/images/shared/cta-background.png",
};
