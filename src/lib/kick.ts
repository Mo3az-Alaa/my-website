import "server-only";
import streamersList from "../../data/streamers.json";
import { siteConfig } from "@/config/site";
import { cached, fetchWithTimeout } from "./cache";
import { env } from "./env";
import type { Streamer, StreamersResponse } from "./types";

/**
 * Official Kick Public API (https://docs.kick.com)
 *  - App Access Token: POST https://id.kick.com/oauth/token (client_credentials, x-www-form-urlencoded)
 *  - Channels:    GET https://api.kick.com/public/v1/channels?slug=a&slug=b   (max 50 slugs / request)
 *  - Livestreams: GET https://api.kick.com/public/v1/livestreams?broadcaster_user_id=1&broadcaster_user_id=2
 *  - Users:       GET https://api.kick.com/public/v1/users?id=1&id=2           (profile_picture)
 * All calls happen server-side only; KICK_CLIENT_SECRET never reaches the browser.
 */

const API = "https://api.kick.com/public/v1";
const TOKEN_URL = "https://id.kick.com/oauth/token";
const BATCH = 50;

type ListEntry = { slug: string; displayName?: string };

type KickChannel = {
  broadcaster_user_id?: number;
  slug?: string;
  banner_picture?: string;
  stream_title?: string;
  category?: { id?: number; name?: string; thumbnail?: string } | null;
  stream?: {
    is_live?: boolean;
    viewer_count?: number;
    thumbnail?: string;
    start_time?: string;
  } | null;
};

type KickLivestream = {
  broadcaster_user_id?: number;
  slug?: string;
  stream_title?: string;
  viewer_count?: number;
  thumbnail?: string;
  profile_picture?: string;
  category?: { name?: string } | null;
};

type KickUser = { user_id?: number; name?: string; profile_picture?: string };

// ---------------------------------------------------------------- token ----

let token: { value: string; expires: number } | null = null;
let tokenPromise: Promise<string> | null = null;

async function getAppToken(force = false): Promise<string> {
  if (!force && token && token.expires > Date.now()) return token.value;
  if (tokenPromise) return tokenPromise;

  tokenPromise = (async () => {
    const body = new URLSearchParams({
      grant_type: "client_credentials",
      client_id: env.kickClientId,
      client_secret: env.kickClientSecret,
    });
    const res = await fetchWithTimeout(
      TOKEN_URL,
      { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body },
      siteConfig.upstreamTimeoutMs,
    );
    if (!res.ok) throw new Error(`kick token ${res.status}`);
    const json = await res.json();
    if (!json?.access_token) throw new Error("kick token: missing access_token");
    const expiresIn = Number(json.expires_in) || 3600;
    // Refresh one minute before actual expiry.
    token = { value: json.access_token, expires: Date.now() + Math.max(60, expiresIn - 60) * 1000 };
    return token.value;
  })().finally(() => {
    tokenPromise = null;
  });
  return tokenPromise;
}

async function kickGet<T>(path: string, params: URLSearchParams): Promise<T[]> {
  const url = `${API}${path}?${params.toString()}`;
  let auth = await getAppToken();
  let res = await fetchWithTimeout(
    url,
    { headers: { Authorization: `Bearer ${auth}`, Accept: "application/json" } },
    siteConfig.upstreamTimeoutMs,
  );
  if (res.status === 401) {
    // Token revoked/expired early — refresh once and retry.
    auth = await getAppToken(true);
    res = await fetchWithTimeout(
      url,
      { headers: { Authorization: `Bearer ${auth}`, Accept: "application/json" } },
      siteConfig.upstreamTimeoutMs,
    );
  }
  if (!res.ok) throw new Error(`kick ${path} ${res.status}`);
  const json = await res.json();
  return Array.isArray(json?.data) ? (json.data as T[]) : [];
}

/** Kick slugs are lowercase with "-" where usernames use "_" (3li_Boltx → 3li-boltx). */
function normSlug(s: string): string {
  return s.trim().toLowerCase().replace(/_/g, "-");
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// -------------------------------------------------------------- helpers ----

function loadList(): ListEntry[] {
  const seen = new Set<string>();
  return (streamersList as ListEntry[])
    .map((s) => ({ slug: String(s.slug ?? "").trim(), displayName: s.displayName?.trim() }))
    .filter((s) => s.slug && !seen.has(normSlug(s.slug)) && seen.add(normSlug(s.slug)));
}

export function titleMatchesKayan(title: string | null | undefined): boolean {
  if (!title) return false;
  const t = title.toLowerCase();
  return siteConfig.kayanKeywords.some((k) => t.includes(k.toLowerCase()));
}

function base(entry: ListEntry): Streamer {
  return {
    slug: entry.slug,
    displayName: entry.displayName || entry.slug,
    url: `https://kick.com/${entry.slug}`,
    avatar: null,
    banner: null,
    status: "unknown",
    title: null,
    viewers: 0,
    category: null,
    thumbnail: null,
    inKayan: false,
  };
}

export function sortStreamers(list: Streamer[]): Streamer[] {
  const rank = { live: 0, offline: 1, unknown: 2 } as const;
  return [...list].sort(
    (a, b) =>
      rank[a.status] - rank[b.status] ||
      b.viewers - a.viewers ||
      a.displayName.localeCompare(b.displayName),
  );
}

function summarize(source: StreamersResponse["source"], streamers: Streamer[]): StreamersResponse {
  const sorted = sortStreamers(streamers);
  return {
    source,
    streamers: sorted,
    liveCount: sorted.filter((s) => s.status === "live").length,
    kayanLiveCount: sorted.filter((s) => s.inKayan).length,
    updatedAt: new Date().toISOString(),
  };
}

// ----------------------------------------------------------------- real ----

async function fromKick(list: ListEntry[]): Promise<StreamersResponse> {
  // 1) Channels in batches of up to 50 slugs.
  const channels = (
    await Promise.all(
      chunk(
        [...new Set(list.flatMap((s) => [s.slug.toLowerCase(), normSlug(s.slug)]))],
        BATCH,
      ).map((group) => {
        const p = new URLSearchParams();
        group.forEach((slug) => p.append("slug", slug));
        return kickGet<KickChannel>("/channels", p);
      }),
    )
  ).flat();

  const bySlug = new Map(channels.filter((c) => c.slug).map((c) => [normSlug(c.slug!), c]));
  const ids = [...new Set(channels.map((c) => c.broadcaster_user_id).filter((x): x is number => typeof x === "number"))];
  const liveIds = channels
    .filter((c) => c.stream?.is_live && typeof c.broadcaster_user_id === "number")
    .map((c) => c.broadcaster_user_id!);

  // 2) Avatars (users) + live details (livestreams). Both best-effort.
  const [users, lives] = await Promise.all([
    Promise.all(
      chunk(ids, BATCH).map((g) => {
        const p = new URLSearchParams();
        g.forEach((id) => p.append("id", String(id)));
        return kickGet<KickUser>("/users", p);
      }),
    )
      .then((r) => r.flat())
      .catch((e) => (console.warn("[kick] users failed:", e.message), [] as KickUser[])),
    liveIds.length
      ? Promise.all(
          chunk(liveIds, BATCH).map((g) => {
            const p = new URLSearchParams();
            g.forEach((id) => p.append("broadcaster_user_id", String(id)));
            return kickGet<KickLivestream>("/livestreams", p);
          }),
        )
          .then((r) => r.flat())
          .catch((e) => (console.warn("[kick] livestreams failed:", e.message), [] as KickLivestream[]))
      : Promise.resolve([] as KickLivestream[]),
  ]);

  const userById = new Map(users.map((u) => [u.user_id, u]));
  const liveById = new Map(lives.map((l) => [l.broadcaster_user_id, l]));

  const streamers = list.map((entry): Streamer => {
    const s = base(entry);
    const ch = bySlug.get(normSlug(entry.slug));
    if (!ch) return s; // not returned by Kick → Unknown
    const uid = ch.broadcaster_user_id;
    const user = uid !== undefined ? userById.get(uid) : undefined;
    const live = uid !== undefined ? liveById.get(uid) : undefined;
    const isLive = Boolean(ch.stream?.is_live);

    s.avatar = user?.profile_picture || live?.profile_picture || null;
    s.banner = ch.banner_picture || null;
    if (ch.slug) s.url = `https://kick.com/${ch.slug}`;
    if (!entry.displayName && user?.name) s.displayName = user.name;
    s.status = isLive ? "live" : "offline";
    if (isLive) {
      s.title = live?.stream_title || ch.stream_title || null;
      s.viewers = live?.viewer_count ?? ch.stream?.viewer_count ?? 0;
      s.category = live?.category?.name || ch.category?.name || null;
      s.thumbnail = live?.thumbnail || ch.stream?.thumbnail || null;
      s.inKayan = titleMatchesKayan(s.title);
    }
    return s;
  });

  return summarize("kick", streamers);
}

// ----------------------------------------------------------------- mock ----

function mock(list: ListEntry[]): StreamersResponse {
  const bucket = Math.floor(Date.now() / 60_000);
  const titles = [
    "🔴 KAYAN CFW | يوم جديد في المدينة",
    "سيرفر كيان — مطاردات الشرطة",
    "Just Chatting with the squad",
    "KAYAN RP — new heist tonight",
  ];
  const streamers = list.map((entry, i): Streamer => {
    const s = base(entry);
    const h = (i * 7919 + bucket * 31) % 100;
    s.status = h < 55 ? "live" : "offline";
    if (s.status === "live") {
      s.title = titles[(i + bucket) % titles.length];
      s.viewers = 40 + ((h * 53) % 2400);
      s.category = s.title.includes("Chatting") ? "Just Chatting" : "Grand Theft Auto V";
      s.inKayan = titleMatchesKayan(s.title);
    }
    return s;
  });
  return summarize("mock", streamers);
}

// --------------------------------------------------------------- public ----

export function kickConfigured(): boolean {
  return Boolean(env.kickClientId && env.kickClientSecret);
}

export async function getStreamers(): Promise<StreamersResponse> {
  const list = loadList();
  if (env.mock || !kickConfigured()) return mock(list);
  return cached("kick-streamers", siteConfig.cacheTtl.streamers, async () => {
    try {
      return await fromKick(list);
    } catch (err) {
      console.warn("[kick] failed:", (err as Error).message);
      // API failure → every streamer "Unknown", "View Channel" still works.
      return summarize("error", list.map(base));
    }
  });
}
