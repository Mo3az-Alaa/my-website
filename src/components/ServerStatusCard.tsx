"use client";

import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

const SEGMENTS = 24;

/**
 * HUD panel: Online/Offline, players/max (segmented meter), hostname with FiveM ^codes
 * stripped, Connect + Copy connect, last-updated time.
 */
export function ServerStatusCard() {
  const { t, lang } = useLang();
  const { status, loading } = useServerStatus();
  const [copied, setCopied] = useState(false);

  const online = Boolean(status?.online);
  const clients = status?.clients ?? 0;
  const max = status?.maxClients ?? 0;
  const pct = max > 0 ? Math.min(100, Math.round((clients / max) * 100)) : 0;
  const lit = online ? Math.round((pct / 100) * SEGMENTS) : 0;

  const updated = status?.updatedAt
    ? new Date(status.updatedAt).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "—";

  async function copy() {
    if (!status?.connectCommand) return;
    try {
      await navigator.clipboard.writeText(status.connectCommand);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = status.connectCommand;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="status" className="panel cut-lg relative scroll-mt-24 p-5 sm:p-7" aria-busy={loading} aria-label={t.status.panel}>
      {/* corner ticks */}
      <span className="pointer-events-none absolute end-4 top-4 size-3 border-e-2 border-t-2 border-flame/70" />
      <span className="pointer-events-none absolute start-4 bottom-4 size-3 border-s-2 border-b-2 border-steel/50" />

      <div className="flex items-center justify-between gap-3">
        <span className="kicker" dir="ltr">{"// "}{t.status.panel}</span>
        <span
          className={`cut-sm inline-flex items-center gap-2 px-3 py-1.5 font-display text-[11px] font-bold tracking-widest uppercase ${
            loading ? "bg-white/5 text-muted" : online ? "bg-online/15 text-online" : "bg-live/15 text-live"
          }`}
        >
          <span className={`size-1.5 rounded-full ${loading ? "animate-pulse bg-muted" : online ? "animate-pulse bg-online" : "bg-live"}`} />
          {loading ? t.status.loading : online ? t.status.online : t.status.offline}
        </span>
      </div>

      <p className="mt-4 truncate text-sm text-muted" dir="auto" title={status?.hostname}>
        {status?.hostname ?? "KAYAN CFW"}
      </p>

      {/* Big counter */}
      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-display leading-none font-bold tabular-nums" dir="ltr">
            <span className="text-6xl text-ink sm:text-7xl">{loading ? "--" : clients}</span>
            <span className="text-2xl text-faint"> / {loading ? "--" : max}</span>
          </div>
          <div className="mt-2 text-sm font-bold text-steel">{t.status.players}</div>
        </div>
        <div className="text-end">
          <div className="font-display text-3xl font-bold text-flame tabular-nums" dir="ltr">{online ? pct : 0}%</div>
          <div className="text-[11px] font-bold tracking-widest text-faint uppercase">{t.status.capacity}</div>
        </div>
      </div>

      {/* Segmented meter (fills from the start side) */}
      <div
        className="mt-5 grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${SEGMENTS}, minmax(0, 1fr))` }}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={clients}
        aria-label={t.status.players}
      >
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <span
            key={i}
            className={`h-4 -skew-x-[20deg] transition-colors duration-500 ${i < lit ? "bg-flame shadow-[0_0_10px_rgba(255,138,0,0.6)]" : "bg-white/[0.06]"}`}
            style={i < lit ? { opacity: 0.55 + (0.45 * (i + 1)) / Math.max(lit, 1) } : undefined}
          />
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {status?.connectUrl ? (
          <a href={status.connectUrl} className="btn-flame">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            {t.status.connect}
          </a>
        ) : (
          <button className="btn-flame" disabled>{t.status.connect}</button>
        )}
        <button type="button" onClick={copy} disabled={!status?.connectCommand} className="btn-steel">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="9" y="9" width="11" height="11" />
            <path d="M5 15V5h10" />
          </svg>
          {copied ? t.status.copied : t.status.copy}
        </button>
      </div>

      {status?.connectCommand && (
        <div className="mt-3 flex items-center gap-2 border-s-2 border-flame bg-black/40 px-3 py-2.5 font-mono text-xs text-steel" dir="ltr">
          <span className="text-flame">&gt;</span>
          <span className="truncate">{status.connectCommand}</span>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs text-faint">
        <span>
          {t.status.lastUpdated}: <span className="tabular-nums text-muted">{updated}</span>
        </span>
        <span>{t.status.autoRefresh}</span>
      </div>

      {status?.source === "mock" && (
        <p className="mt-3 border border-dashed border-line px-3 py-2 text-center text-xs text-faint">{t.status.demo}</p>
      )}
    </section>
  );
}
