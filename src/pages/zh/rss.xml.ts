import type { APIContext } from "astro";
import { rssResponse } from "@/lib/rss";

/** Blog RSS feed in Simplified Chinese at /zh/rss.xml. */
export function GET(context: APIContext) {
  return rssResponse(context, "zh-CN");
}
