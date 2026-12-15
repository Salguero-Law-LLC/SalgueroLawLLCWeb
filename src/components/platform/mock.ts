/**
 * Shared classes for the HTML product mockups on the Platform page
 * (floating cards, status pills, icon tiles). Values from the Figma / Framer mockups.
 */
import type { Tone } from "@/config/pages/servicios";

/** White floating card with a hairline border and soft shadow. */
export const mockCard =
  "rounded-[16px] border border-[rgb(39_40_88/0.07)] bg-white/94 shadow-[0_1px_2px_0_rgb(39_40_88/0.05),0_12px_32px_-8px_rgb(39_40_88/0.08)]";

/** Soft shadow used by tiles and pills (Figma "shadow-card" at 1px/10px). */
export const mockShadow = "shadow-[0_1px_1px_0_rgb(39_40_88/0.05),0_10px_14px_0_rgb(39_40_88/0.07)]";

/** White → pale gold tile behind the Salguero mark. */
export const mockTile = "bg-[radial-gradient(50%_50%_at_30%_25%,#fff_35%,#eee6cc_100%)]";

/** Small status pill: background + text colour per tone. */
export const pillTone: Record<Tone, string> = {
  blue: "bg-[#f4f2ea] text-[#272856]",
  green: "bg-[#e6e7f4] text-[#272856]",
  violet: "bg-[#ececf6] text-[#272856]",
  grey: "bg-[#f3f4f6] text-[#3f464d]",
  sky: "bg-[#d6d7ea] text-ink-2",
};

/** Salguero S mark (24×24 grid). */
export const markPaths = {
  circle: "M22.615 12c0 5.863-4.752 10.616-10.615 10.616S1.385 17.863 1.385 12 6.137 1.385 12 1.385 22.615 6.137 22.615 12Z",
  s: "M16.023 8.360C16.023 7.402 14.491 6.923 12.000 6.923C9.414 6.923 7.689 7.977 7.689 9.701C7.689 11.329 9.318 12.096 12.000 12.096C14.682 12.096 16.311 12.862 16.311 14.491C16.311 16.215 14.586 17.077 12.000 17.077C9.509 17.077 7.977 16.598 7.977 15.640",
};
