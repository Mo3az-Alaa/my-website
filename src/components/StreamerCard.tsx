"use client";

/* eslint-disable @next/next/no-img-element -- Kick CDN images; plain <img> avoids remotePatterns churn */
import type { Streamer } from "@/lib/types";
import { useLang } from "./LanguageProvider";
import { LiveBadge } from "./LiveBadge";

function initials(name: string) {
  return name.trim().slice(0, 2).toUpperCase();
}

export function StreamerCard({ streamer: s }: { streamer: Streamer }) {
  const { t, lang } = useLang();
  const live = s.status === "live";
  const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US");

  return (
    <article
      className={`card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 ${live ? "hover:border-accent/50 hover:shadow-glow" : "hover:border-line-strong"}`}
    >
      {/* Thumbnail (live only) */}
      {live && (
        <div className="relative aspect-video bg-surface-2">
          {s.thumbnail ? (
            <img src={s.thumbnail} alt="" loading="lazy" className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center bg-linear-to-br from-accent/25 via-surface-2 to-void">
              <span className="text-4xl font-black text-white/15" dir="ltr">KICK</span>
            </div>
          )}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-2.5">
            <LiveBadge status="live" />
            <span className="rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-bold tabular-nums">
              👁 {fmt.format(s.viewers)} {t.streamers.viewers}
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-center gap-3">
          <div className={`relative shrink-0 rounded-full p-0.5 ${live ? "bg-linear-to-br from-live to-accent" : "bg-line"}`}>
            {s.avatar ? (
              <img src={s.avatar} alt={s.displayName} loading="lazy" className="size-12 rounded-full bg-surface-2 object-cover" />
            ) : (
              <div className="grid size-12 place-items-center rounded-full bg-surface-2 text-sm font-black text-muted" dir="ltr">
                {initials(s.displayName)}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-black" dir="auto">{s.displayName}</h3>
            <p className="truncate text-xs text-faint" dir="ltr">kick.com/{s.slug}</p>
          </div>
          {!live && <LiveBadge status={s.status} />}
        </div>

        {live && (
          <div className="space-y-2">
            <p className="line-clamp-2 text-sm leading-relaxed text-ink/90" dir="auto" title={s.title ?? ""}>
              {s.title}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {s.category && (
                <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-bold text-muted">{s.category}</span>
              )}
              {s.inKayan && (
                <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent ring-1 ring-accent/30">
                  {t.streamers.liveInKayan}
                </span>
              )}
            </div>
          </div>
        )}

        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-auto w-full ${live ? "btn-primary" : "btn-muted"}`}
        >
          {live ? t.streamers.watch : t.streamers.view}
          <svg viewBox="0 0 24 24" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </div>
    </article>
  );
}
