"use client";

/* eslint-disable @next/next/no-img-element -- Kick CDN images; plain <img> avoids remotePatterns churn */
import type { Streamer } from "@/lib/types";
import { useLang } from "./LanguageProvider";
import { LiveBadge } from "./LiveBadge";

function initials(name: string) {
  return name.replace(/[^A-Za-z0-9\u0600-\u06FF]/g, "").slice(0, 2).toUpperCase() || "K";
}

/** Creator card — same layout as kayancfw.com/creators. */
export function StreamerCard({ streamer: s }: { streamer: Streamer }) {
  const { t, lang } = useLang();
  const live = s.status === "live";
  const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US");
  const bg = (live && s.thumbnail) || s.banner || "/banner.webp";

  return (
    <article className="group flex w-full flex-col">
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-video w-full overflow-hidden rounded-[10px] border border-white/[0.08] bg-black/60 shadow-[0_12px_30px_rgba(0,0,0,0.7)] transition-colors duration-300 group-hover:border-gold/70"
        aria-label={`${s.displayName} — Kick`}
      >
        <img
          src={bg}
          alt=""
          loading="lazy"
          className={`size-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${live ? "opacity-90 group-hover:opacity-100" : "opacity-45 grayscale-[35%] group-hover:opacity-70"}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/95 via-black/35 to-transparent" />

        {/* Top row: status + viewers */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
          <LiveBadge status={s.status} />
          {live && (
            <span className="flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xl" dir="ltr">
              <svg className="size-3.5 text-white/90" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span className="font-mono font-extrabold tracking-tight">{fmt.format(s.viewers)}</span>
            </span>
          )}
        </div>

        {/* Bottom: avatar + name + category */}
        <div className="absolute start-4 bottom-3.5 z-10 flex items-center gap-3.5" dir="ltr">
          <div className={`relative shrink-0 overflow-hidden rounded-full border-2 bg-black shadow-lg ${live ? "border-gold" : "border-gold/50"}`}>
            {s.avatar ? (
              <img src={s.avatar} alt={s.displayName} loading="lazy" className="size-12 rounded-full object-cover" />
            ) : (
              <div className="grid size-12 place-items-center text-sm font-black text-gold">{initials(s.displayName)}</div>
            )}
          </div>
          <div className="flex min-w-0 flex-col text-left">
            <span className="truncate text-base leading-tight font-black text-gold drop-shadow-[0_0_12px_rgba(255,187,88,0.3)] transition-colors group-hover:text-white sm:text-lg">
              {s.displayName}
            </span>
            <span className="mt-0.5 truncate text-xs font-semibold text-gold-soft drop-shadow-md sm:text-sm">
              {live ? s.category || "Kick" : `kick.com/${s.url.split("/").pop()}`}
            </span>
          </div>
        </div>
      </a>

      {/* Title + action */}
      <div className="flex items-center justify-between gap-3 px-1 pt-3 pb-1">
        <div className="min-w-0 flex-1">
          {live ? (
            <p className="truncate text-sm font-semibold text-gold-pale transition-colors group-hover:text-gold sm:text-base" dir="auto" title={s.title ?? ""}>
              {s.title}
            </p>
          ) : (
            <p className="truncate text-sm text-neutral-500">
              {s.status === "unknown" ? t.streamers.unknown : t.streamers.offline}
            </p>
          )}
          {s.inKayan && (
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-gold">
              <span className="size-1.5 rounded-full bg-gold" /> {t.streamers.liveInKayan}
            </span>
          )}
        </div>
        <a href={s.url} target="_blank" rel="noopener noreferrer" className={live ? "chip-gold" : "chip-muted"}>
          <span>{live ? t.streamers.watch : t.streamers.view}</span>
          <span className="text-[10px]">↗</span>
        </a>
      </div>
    </article>
  );
}
