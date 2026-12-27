import { getCollection, type CollectionEntry } from "astro:content";
import { localeMeta, type Locale } from "@/i18n/config";

/**
 * Helpers for blog posts (content collections in src/content.config.ts).
 * Add a post: create src/content/blog/{es,en,zh}/<slug>.mdx with frontmatter.
 * The file name is the URL slug.
 */

export type Post = CollectionEntry<"blog">;

/** URL slug of a post (id without the locale folder, e.g. "es/foo" → "foo"). */
export function postSlug(post: Post): string {
  return post.id.replace(/^[^/]+\//, "");
}

/** All posts (every language), newest first. */
export async function getAllPosts(): Promise<Post[]> {
  return (await getCollection("blog")).sort((a, b) => b.data.date.localeCompare(a.data.date));
}

/** Posts of one language, newest first. */
export async function getPosts(locale: Locale = "es"): Promise<Post[]> {
  return (await getAllPosts()).filter((post) => post.data.lang === locale);
}

/** Alternates (slugs) of the same article in every language, keyed by locale. */
export function getTranslations(post: Post, all: Post[]): Partial<Record<Locale, string>> {
  const result: Partial<Record<Locale, string>> = {};
  for (const other of all) {
    if (other.data.translationKey === post.data.translationKey) {
      result[other.data.lang] = postSlug(other);
    }
  }
  return result;
}

/** "2026-09-02" → "2 sep 2026" / "2 de septiembre de 2026" (localized). */
export function formatDate(iso: string, locale: Locale = "es", month: "short" | "long" = "short") {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(localeMeta[locale].dateLocale, {
    month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
