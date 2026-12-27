import { localeMeta, type Locale } from "./config";

/**
 * One path per page in each locale. Spanish keeps the original URLs (no prefix);
 * English and Chinese use /en and /zh with translated slugs.
 */
export const routes = {
  home: { es: "/", en: "/en", "zh-CN": "/zh" },
  services: { es: "/servicios", en: "/en/services", "zh-CN": "/zh/services" },
  approach: { es: "/enfoque", en: "/en/approach", "zh-CN": "/zh/approach" },
  partners: { es: "/partners", en: "/en/partners", "zh-CN": "/zh/partners" },
  about: { es: "/nosotros", en: "/en/about", "zh-CN": "/zh/about" },
  blog: { es: "/blog", en: "/en/blog", "zh-CN": "/zh/blog" },
  contact: { es: "/consulta", en: "/en/contact", "zh-CN": "/zh/contact" },
  privacy: { es: "/privacy-policy", en: "/en/privacy-policy", "zh-CN": "/zh/privacy-policy" },
  terms: { es: "/terms-of-service", en: "/en/terms-of-service", "zh-CN": "/zh/terms-of-service" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** Localized URL for a page. */
export function routeHref(key: RouteKey, locale: Locale): string {
  return routes[key][locale];
}

/** All locale versions of a page (for hreflang and the language switcher). */
export function routeAlternates(key: RouteKey): Record<Locale, string> {
  return routes[key];
}

/** Blog index URL for a locale. */
export function blogHref(locale: Locale): string {
  return routes.blog[locale];
}

/** Blog post URL for a locale and slug. */
export function postHref(locale: Locale, slug: string): string {
  const base: string = routes.blog[locale];
  return `${base}/${slug}`;
}

const clean = (p: string) => p.replace(/\/+$/, "") || "/";

/** Find the matching paths for a static page from its current pathname. */
export function alternatesForPath(pathname: string): Record<Locale, string> {
  const path = clean(pathname);
  for (const key of Object.keys(routes) as RouteKey[]) {
    const group = routes[key];
    if (Object.values(group).some((p) => clean(p) === path)) return { ...group };
  }
  return { ...routes.home };
}

/** Prefix for the locale home, e.g. "" for es, "/en" for en. */
export function localePrefix(locale: Locale): string {
  const p = localeMeta[locale].path;
  return p ? `/${p}` : "";
}
