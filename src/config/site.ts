/**
 * Central site configuration — edit links, keywords and refresh intervals here.
 * Colors and fonts live in src/app/globals.css (`@theme` block) and src/app/layout.tsx.
 */
export const siteConfig = {
  name: "KAYAN CFW",
  mainSite: "https://kayancfw.com",
  /**
   * cfx.re join code used when the CFX_CODE env variable is not set.
   * (Official code from kayancfw.com.) Env always wins if provided.
   */
  defaultCfxCode: "z5ozl5",
  links: {
    rules: "https://kayancfw.com/rules",
    whitelist: "https://kayancfw.com/apply",
    creators: "https://kayancfw.com/creators",
    store: "https://kayan-cfw.tebex.io/",
    discord: "https://discord.gg/kyn",
    instagram: "https://www.instagram.com/kayancfw",
    tiktok: "https://www.tiktok.com/@kayancfw",
    youtube: "https://www.youtube.com/@kayancfw",
  },
  /** A stream counts as "Live in KAYAN" if its title contains any of these (case-insensitive). */
  kayanKeywords: ["kayan", "كيان", "kyn"],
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
