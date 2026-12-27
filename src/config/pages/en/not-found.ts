/**
 * 404 page content (src/pages/404.astro).
 */
import { getSite } from "@/i18n/site";

const siteConfig = getSite("en");

export const notFound = {
  seo: {
    title: "Page not found",
    description: "The page you are looking for may have moved. Return to the home page or book a consultation.",
  },
  code: "404",
  title: "This page isn't on the map",
  description: "The link may be outdated or the page may have moved. Our firm continues to serve clients in Mexico, the United States and Spain.",
  primary: { label: "Back to home", href: "/en" },
  secondary: { label: siteConfig.cta.label, href: siteConfig.cta.href },
};
