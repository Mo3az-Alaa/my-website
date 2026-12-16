# KAYAN CFW — Website

Next.js (App Router) + TypeScript + Tailwind CSS v4 website for the **KAYAN CFW** FiveM roleplay server.
Arabic (RTL) by default, with an English toggle. Mobile-first. Deployable to Vercel.

- **Home (`/`)** — live server status (Online/Offline, players/max with progress bar, hostname with `^` colour codes stripped), **Connect** and **Copy connect** buttons, auto-refresh every 30 s with last-updated time.
- **Streamers (`/streamers`)** — Kick channels from `data/streamers.json` via the **official Kick Public API**, LIVE/OFFLINE/UNKNOWN badges, "Live in KAYAN" filter, live-first sorting by viewers, auto-refresh every 60 s.
- **Navbar** — Home, Streamers, Rules, Whitelist (the last two link to kayancfw.com), plus a live player-count pill on every page and the AR/EN toggle.

---

## 1. Setup

Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Production check:

```bash
npm run build && npm start
```

> **Defaults:** server status uses the official KAYAN code `z5ozl5` (from `src/config/site.ts`) when `CFX_CODE` is empty. Streamers fall back to demo data when `KICK_CLIENT_SECRET` is empty. Set `MOCK_DATA=1` to preview both pages with demo data offline.

## 2. Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `KICK_CLIENT_ID` | for Kick | Kick app client ID (`01MA05TT78J4K72QMM7Q44JZB3`). |
| `KICK_CLIENT_SECRET` | for Kick | Kick app client secret. **Server-only** — never prefix with `NEXT_PUBLIC_`. |
| `CFX_CODE` | optional | The cfx.re join code (the part after `cfx.re/join/`). Defaults to `z5ozl5`. A full `cfx.re/join/xxxx` link also works. |
| `SERVER_IP` | optional | `IP:PORT` fallback (e.g. `1.2.3.4:30120`). Used when `CFX_CODE` is empty, or if the cfx.re lookup fails. |
| `MOCK_DATA` | optional | `1` = demo data on both pages (local preview). |
| `NEXT_PUBLIC_SITE_URL` | optional | Public URL for Open Graph images (defaults to `https://kayancfw.com`). |

Secrets live in `.env.local` (git-ignored). `.env.example` is the committed template.

## 3. Editing streamers

Edit **`data/streamers.json`**:

```json
[
  { "slug": "kick-username", "displayName": "Name shown on the card" }
]
```

- `slug` is the Kick channel name from `https://kick.com/<slug>` (case-insensitive; `_` and `-` are treated the same, duplicates are ignored). The list ships with the 16 creators shown on kayancfw.com/creators.
- `displayName` is optional; if omitted, the Kick username is used.
- Redeploy (or restart `npm run dev`) after editing — the file is bundled at build time.

**"Live in KAYAN" keywords** — edit `kayanKeywords` in `src/config/site.ts` (default `["kayan", "كيان"]`, case-insensitive match on the stream title).

## 4. How the data flows

All external calls are made **server-side** in API routes; the browser only ever calls `/api/*`.

| Route | Upstream | Cache |
| --- | --- | --- |
| `GET /api/server` | `servers-frontend.fivem.net/api/servers/single/{CFX_CODE}` → fallback `http://{SERVER_IP}/info.json` + `/players.json` | 30 s |
| `GET /api/streamers` | Kick: `id.kick.com/oauth/token` (client_credentials), `api.kick.com/public/v1/channels?slug=…` (batched, 50/request), `/public/v1/users?id=…` (avatars), `/public/v1/livestreams?broadcaster_user_id=…` (live details) | 60 s |

- **Two cache layers:** an in-memory TTL cache per server instance, and `Cache-Control: s-maxage` so Vercel's CDN serves cached responses.
- **Kick token:** the App Access Token is cached until shortly before `expires_in`, and refreshed automatically on a `401`.
- **Timeouts:** every upstream request is aborted after **5 s**. A failed or timed-out server query returns **Offline**. A failed Kick call marks every streamer **Unknown**, and the "View Channel" buttons keep working.
- **Avatars and live details** are best-effort: if `/users` or `/livestreams` fails, cards still render, using initials instead of an avatar.

## 5. Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, click **Add New → Project** and import the repository. The framework is auto-detected as Next.js.
3. Under **Settings → Environment Variables**, add `KICK_CLIENT_ID`, `KICK_CLIENT_SECRET`, `CFX_CODE` and, optionally, `SERVER_IP` (Production, Preview and Development).
4. Deploy. After changing environment variables, **redeploy** for them to take effect.
5. Optional: add your domain under **Settings → Domains**.

## 6. Customising the look

Its own "Angular HUD" look, deliberately distinct from kayancfw.com: `#050507` base, a flame orange→yellow gradient (`#ff8a00`→`#ffd60a`), chamfered (cut-corner) panels and buttons, a faint grid background, Chakra Petch display type with Tajawal/Cairo for Arabic, a segmented player meter and a rotated marquee strip. The mouse cursor is the KAYAN K mark (`public/cursor*.png`, with a glowing variant on links and buttons). Theme tokens and utilities live in `src/app/globals.css`.

- **Colours:** the `@theme` block in `src/app/globals.css` (`--color-void`, `--color-gold`, surfaces, borders) plus the shared `glass`, `card-gold`, `btn-gold`, `btn-dark`, `chip-*` utilities.
- **Fonts:** Tajawal + Cairo (+ Chakra Petch for Latin display text) in `src/app/layout.tsx`.
- **Images:** `public/logo.png`, `logo.webp` and `banner.webp` are the official KAYAN assets; `cursor.png`, `cursor@2x.png`, `cursor-hover.png` and `cursor-hover@2x.png` are generated from the logo.
- **Links (Rules, Whitelist, socials):** `src/config/site.ts`. Social links show in the footer only when they are filled in.
- **Text and translations:** `src/i18n/dict.ts`.

## 7. Project structure

```
data/streamers.json              Streamer list (edit me)
public/logo.png                  Logo
src/config/site.ts               Links, keywords, refresh intervals, cache TTLs
src/i18n/dict.ts                 Arabic / English strings
src/lib/env.ts                   Env reading (server-only)
src/lib/cache.ts                 TTL cache, fetch with timeout, cache headers
src/lib/fivem.ts                 FiveM status + colour-code stripping
src/lib/kick.ts                  Kick token, channels, users, livestreams, mock
src/app/api/server/route.ts      GET /api/server
src/app/api/streamers/route.ts   GET /api/streamers
src/components/
  ServerStatusCard.tsx           Home status card
  StreamerCard.tsx               Streamer card
  LiveBadge.tsx                  LIVE / OFFLINE / UNKNOWN badge
  PlayerPill.tsx                 Navbar player count
  Navbar.tsx, Footer.tsx, StreamersView.tsx, HomeHero.tsx
  LanguageProvider.tsx           AR/EN toggle (stored in localStorage, sets lang/dir)
  ServerStatusProvider.tsx       Shared 30 s poll for the pill and the card
```
