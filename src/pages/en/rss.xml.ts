import type { APIContext } from "astro";
import { rssResponse } from "@/lib/rss";

/** Blog RSS feed in English at /en/rss.xml. */
export function GET(context: APIContext) {
  return rssResponse(context, "en");
}
