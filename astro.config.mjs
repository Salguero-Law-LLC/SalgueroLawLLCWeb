// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

/**
 * The public URL of your site. Used for canonical links, Open Graph and the sitemap.
 * Set SITE_URL, or replace the fallback with your domain. On Vercel the production
 * URL is picked up automatically, so the demo needs no setup.
 */
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.salguerolaw.com");

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: "ignore",
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes("/404") })],
  /** Redirects from the previous (template) routes to the current ones. */
  redirects: {
    "/platform": "/servicios",
    "/security": "/enfoque",
    "/pricing": "/partners",
    "/about": "/nosotros",
    "/book-a-demo": "/consulta",
    // Legacy template articles from the old Halden theme → blog index.
    "/blog/what-your-hipaa-baa-should-actually-cover": "/blog",
    "/blog/the-real-cost-of-a-missed-patient-call": "/blog",
    "/blog/referral-faxes-read-and-booked": "/blog",
    "/blog/prescription-refill-calls-handled-safely": "/blog",
    "/blog/how-a-dermatology-clinic-stopped-losing-monday-mornings": "/blog",
    "/blog/halden-now-speaks-30-languages": "/blog",
    "/blog/fill-same-day-cancellations-before-lunch": "/blog",
    "/blog/a-week-behind-a-pediatric-front-desk": "/blog",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
