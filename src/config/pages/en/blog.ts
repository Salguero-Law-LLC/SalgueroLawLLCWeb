/**
 * Blog content (routes "/en/blog" and "/en/blog/[slug]").
 * ------------------------------------------------------------
 * Posts themselves live in src/content/blog/*.mdx – this file holds
 * the page text around them: headings, tabs, newsletter and labels.
 */
import { getSite } from "@/i18n/site";

const siteConfig = getSite("en");

export const blogPage = {
  seo: {
    title: "Insights",
    description: "Analysis of international taxation, corporate structures and business expansion between Mexico, the United States and Spain.",
  },
  hero: {
    title: "Insights\nSalguero Law",
    description: "International taxation, corporate structures and expansion lessons between Mexico, the United States and Spain.",
  },
  /**
   * Category tabs. The first one shows every post; the others match the
   * `category` field in the post frontmatter.
   */
  categories: ["All", "Practical guides", "International taxation", "Structures & wealth", "Compliance", "Cases"],
  filterLabel: "Filter articles by category",
  latestTitle: "Recent articles",
  /** Posts shown in the grid before "Load more posts". */
  pageSize: 6,
  loadMore: "Load more posts",
  empty: "No articles in this category yet.",
  newsletter: {
    title: "Get new articles in your inbox",
    description: "One email a month. Unsubscribe anytime.",
    label: "Email address",
    placeholder: "you@email.com",
    button: "Subscribe",
    success: "Thank you! You're on the list — check your inbox.",
    error: "Please enter a valid email address.",
  },
};

export const postPage = {
  breadcrumb: { label: "Insights", href: "/en/blog" },
  breadcrumbLabel: "Breadcrumb",
  tocTitle: "On this page",
  shareTitle: "Share",
  /** {url} and {title} are replaced with the post URL and title. */
  share: [
    { label: "in", name: "Share on LinkedIn", href: "https://www.linkedin.com/sharing/share-offsite/?url={url}" },
    { label: "X", name: "Share on X", href: "https://x.com/intent/post?url={url}&text={title}" },
  ],
  copyLink: { name: "Copy link", copied: "Link copied" },
  authorTitle: "Author",
  writtenBy: "Written by",
  tagsLabel: "Tags",
  related: {
    eyebrow: { label: "Insights", tone: "violet" as const, icon: "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z" },
    title: "Related articles",
    viewAll: { label: "View all", href: "/en/blog" },
    /** Posts per page and the most page buttons shown. */
    count: 3,
    maxPages: 5,
    paginationLabel: "Related articles pages",
    pageLabel: "Page",
  },
  publisher: siteConfig.name,
};
