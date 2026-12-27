/**
 * Supported locales. Spanish is the default (no URL prefix); English lives under
 * /en and Simplified Chinese under /zh. The URL path and the BCP-47 language code
 * differ for Chinese, so both are kept here.
 */
export const locales = ["es", "en", "zh-CN"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeMeta: Record<
  Locale,
  {
    /** URL path segment ("" for the default locale). */
    path: string;
    /** BCP-47 code for <html lang> and JSON-LD. */
    htmlLang: string;
    /** Open Graph locale. */
    ogLocale: string;
    /** Intl locale for dates and numbers. */
    dateLocale: string;
    /** Language name written in the language itself. */
    label: string;
    /** Short label for the language switcher. */
    short: string;
  }
> = {
  es: { path: "", htmlLang: "es", ogLocale: "es_US", dateLocale: "es-MX", label: "Español", short: "ES" },
  en: { path: "en", htmlLang: "en", ogLocale: "en_US", dateLocale: "en-US", label: "English", short: "EN" },
  "zh-CN": { path: "zh", htmlLang: "zh-CN", ogLocale: "zh_CN", dateLocale: "zh-CN", label: "简体中文", short: "中文" },
};

/** Locale from a pathname: /en/... → en, /zh/... → zh-CN, anything else → es. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  if (first === "en") return "en";
  if (first === "zh") return "zh-CN";
  return defaultLocale;
}

/** Locale of the page currently being rendered (works in any Astro component). */
export function getLocale(astro: { url: URL }): Locale {
  return localeFromPath(astro.url.pathname);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
