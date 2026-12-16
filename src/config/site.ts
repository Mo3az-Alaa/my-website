/**
 * Central site configuration — edit links, keywords and refresh intervals here.
 * Colors and fonts live in src/app/globals.css (`@theme` block) and src/app/layout.tsx.
 */
export const siteConfig = {
  name: "KAYAN CFW",
  mainSite: "https://kayancfw.com",
  /** Rules / Whitelist link to the existing kayancfw.com pages. */
  links: {
    rules: "https://kayancfw.com/rules",
    whitelist: "https://kayancfw.com/whitelist",
    discord: "", // e.g. "https://discord.gg/xxxx" — leave empty to hide
    tiktok: "",
    youtube: "",
    kick: "",
  },
  /** A stream counts as "Live in KAYAN" if its title contains any of these (case-insensitive). */
  kayanKeywords: ["kayan", "كيان"],
  /** Client-side auto-refresh intervals (ms). */
  refresh: {
    server: 30_000,
    streamers: 60_000,
  },
  /** Server-side cache TTLs (seconds) — 30–60 s as required. */
  cacheTtl: {
    server: 30,
    streamers: 60,
  },
  /** Upstream request timeout (ms). */
  upstreamTimeoutMs: 5_000,
} as const;
