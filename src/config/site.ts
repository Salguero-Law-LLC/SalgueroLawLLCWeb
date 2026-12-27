/**
 * Backwards-compatible Spanish site config. New code should use
 * `getSite(locale)` from "@/i18n/site" (or `getLocale(Astro)` + `getSite`).
 */
import { getSite, type SiteConfig, type NavLink, type FooterColumn } from "@/i18n/site";

export type { SiteConfig, NavLink, FooterColumn };
export { brand, getSite } from "@/i18n/site";

/** Spanish (default) site settings. */
export const siteConfig: SiteConfig = getSite("es");
