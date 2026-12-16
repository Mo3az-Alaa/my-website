"use client";

/* eslint-disable @next/next/no-img-element -- Kick CDN images; plain <img> avoids remotePatterns churn */
import { useState } from "react";
import type { Streamer } from "@/lib/types";
import { useLang } from "./LanguageProvider";
import { LiveBadge } from "./LiveBadge";

function initials(name: string) {
  return name.replace(/[^A-Za-z0-9\u0600-\u06FF]/g, "").slice(0, 2).toUpperCase() || "K";
}

function Avatar({ s, size }: { s: Streamer; size: string }) {
  const [broken, setBroken] = useState(false);
  return s.avatar && !broken ? (
    <img src={s.avatar} alt="" onError={() => setBroken(true)} loading="lazy" className={`${size} cut-sm shrink-0 bg-panel-2 object-cover`} />
  ) : (
    <div className={`${size} cut-sm grid shrink-0 place-items-center bg-panel-2 font-display text-sm font-bold text-steel`} dir="ltr">
      {initials(s.displayName)}
    </div>
  );
}

/**
 * Live → large card with thumbnail, title, viewers, category + "Watch on Kick".
 * Offline / Unknown → compact row with "View Channel".
 */
export function StreamerCard({ streamer: s }: { streamer: Streamer }) {
  const { t, lang } = useLang();
  const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US");
  const handle = s.url.split("/").pop();

  if (s.status !== "live") {
    return (
      <article className="panel-flat cut group flex items-center gap-3 p-3 transition-colors hover:border-line-strong hover:bg-panel-2">
        <Avatar s={s} size="size-12" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-extrabold text-ink" dir="auto">{s.displayName}</h3>
          <p className="truncate font-mono text-[11px] text-faint" dir="ltr">kick.com/{handle}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <LiveBadge status={s.status} />
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            {t.streamers.view} ↗
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="panel cut-lg group flex flex-col overflow-hidden">
      <a href={s.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-video overflow-hidden bg-panel-2" aria-label={`${s.displayName} — Kick`}>
        <img
          src={s.thumbnail || s.banner || "/banner.webp"}
          alt=""
          onError={(e) => {
            if (!e.currentTarget.src.endsWith("/banner.webp")) e.currentTarget.src = "/banner.webp";
          }}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-panel via-transparent to-black/30" />
        <LiveBadge status="live" className="absolute start-3 top-3" />
        <span className="cut-sm absolute end-3 bottom-3 flex items-center gap-1.5 bg-black/75 px-2.5 py-1 font-mono text-xs font-bold text-ink" dir="ltr">
          <span className="size-1.5 rounded-full bg-live" />
          {fmt.format(s.viewers)} <span className="font-sans font-semibold text-muted">{t.streamers.viewers}</span>
        </span>
      </a>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-3">
          <Avatar s={s} size="size-11" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-extrabold text-ink" dir="auto">{s.displayName}</h3>
            <div className="flex flex-wrap items-center gap-1.5">
              {s.category && <span className="truncate text-xs font-semibold text-flame-2">{s.category}</span>}
              {s.inKayan && (
                <span className="cut-sm bg-flame px-1.5 py-px text-[10px] font-extrabold text-black">{t.streamers.liveInKayan}</span>
              )}
            </div>
          </div>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-steel" dir="auto" title={s.title ?? ""}>
          {s.title}
        </p>
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-flame mt-auto h-11 w-full">
          {t.streamers.watch}
          <svg viewBox="0 0 24 24" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M7 17L17 7M9 7h8v8" /></svg>
        </a>
      </div>
    </article>
  );
}
