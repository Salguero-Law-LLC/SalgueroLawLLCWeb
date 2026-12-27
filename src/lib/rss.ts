import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import type { Locale } from "@/i18n/config";
import { postHref } from "@/i18n/routing";
import { getSite } from "@/i18n/site";
import { getPosts, postSlug } from "@/lib/content";

/** RSS feed for one locale (/rss.xml, /en/rss.xml, /zh/rss.xml). */
export async function rssResponse(context: APIContext, locale: Locale) {
  const siteConfig = getSite(locale);
  const feedName = locale === "es" ? "Perspectivas" : locale === "en" ? "Insights" : "洞察";
  const posts = await getPosts(locale);
  return rss({
    title: `${siteConfig.name} — ${feedName}`,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.excerpt,
      pubDate: new Date(`${post.data.date}T00:00:00Z`),
      link: `${postHref(locale, postSlug(post))}/`,
      categories: [post.data.category],
      author: post.data.author.name,
    })),
  });
}
