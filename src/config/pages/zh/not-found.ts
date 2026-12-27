/**
 * 404 page content (src/pages/404.astro).
 */
import { getSite } from "@/i18n/site";

const siteConfig = getSite("zh-CN");

export const notFound = {
  seo: {
    title: "页面未找到",
    description: "您访问的页面可能已移动。请返回首页或预约咨询。",
  },
  code: "404",
  title: "此页面不在我们的地图上",
  description: "该链接可能已过期，或页面已被移动。我们的律所仍在墨西哥、美国和西班牙为客户提供服务。",
  primary: { label: "返回首页", href: "/zh" },
  secondary: { label: siteConfig.cta.label, href: siteConfig.cta.href },
};
