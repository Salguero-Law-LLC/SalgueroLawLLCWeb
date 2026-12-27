import { getSite } from "@/i18n/site";
import type { Locale } from "@/i18n/config";

/** Default share image (public/og.png, 1200×630). */
export const defaultOgImage = { src: "/og.png", width: 1200, height: 630 };

/** "Pricing" → "Pricing | Salguero Law". No title → the localized default site title. */
export function pageTitle(title?: string, locale: Locale = "es") {
  const siteConfig = getSite(locale);
  return title ? `${title} | ${siteConfig.name}` : siteConfig.title;
}

/** Absolute URL for a path, using the `site` from astro.config.mjs. */
export function absoluteUrl(path: string) {
  return new URL(path, `${getSite("es").url}/`).toString();
}
