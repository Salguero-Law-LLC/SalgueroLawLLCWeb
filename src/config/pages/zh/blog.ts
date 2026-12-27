/**
 * Blog content (routes "/zh/blog" and "/zh/blog/[slug]").
 * ------------------------------------------------------------
 * Posts themselves live in src/content/blog/*.mdx – this file holds
 * the page text around them: headings, tabs, newsletter and labels.
 */
import { getSite } from "@/i18n/site";

const siteConfig = getSite("zh-CN");

export const blogPage = {
  seo: {
    title: "洞察",
    description: "国际税务、公司架构以及墨西哥、美国与西班牙之间业务扩张的分析。",
  },
  hero: {
    title: "Salguero Law\n洞察",
    description: "国际税务、公司架构，以及墨西哥、美国与西班牙之间的扩张经验。",
  },
  /**
   * Category tabs. The first one shows every post; the others match the
   * `category` field in the post frontmatter.
   */
  categories: ["全部", "实用指南", "国际税务", "架构与财富", "合规", "案例"],
  filterLabel: "按类别筛选文章",
  latestTitle: "最新文章",
  /** Posts shown in the grid before "Load more posts". */
  pageSize: 6,
  loadMore: "加载更多文章",
  empty: "该类别暂无文章。",
  newsletter: {
    title: "通过邮件接收新文章",
    description: "每月一封邮件，可随时取消订阅。",
    label: "电子邮箱",
    placeholder: "your@email.com",
    button: "订阅",
    success: "感谢订阅！您已加入名单——请查收邮件。",
    error: "请输入有效的电子邮箱地址。",
  },
};

export const postPage = {
  breadcrumb: { label: "洞察", href: "/zh/blog" },
  breadcrumbLabel: "面包屑导航",
  tocTitle: "本页内容",
  shareTitle: "分享",
  /** {url} and {title} are replaced with the post URL and title. */
  share: [
    { label: "in", name: "分享到 LinkedIn", href: "https://www.linkedin.com/sharing/share-offsite/?url={url}" },
    { label: "X", name: "分享到 X", href: "https://x.com/intent/post?url={url}&text={title}" },
  ],
  copyLink: { name: "复制链接", copied: "链接已复制" },
  authorTitle: "作者",
  writtenBy: "作者",
  tagsLabel: "标签",
  related: {
    eyebrow: { label: "洞察", tone: "violet" as const, icon: "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z" },
    title: "相关文章",
    viewAll: { label: "查看全部", href: "/zh/blog" },
    /** Posts per page and the most page buttons shown. */
    count: 3,
    maxPages: 5,
    paginationLabel: "相关文章分页",
    pageLabel: "第",
  },
  publisher: siteConfig.name,
};
