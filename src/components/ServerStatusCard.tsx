"use client";

import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

/** Home page server status: Online/Offline, players/max bar, hostname, Connect + Copy. */
export function ServerStatusCard() {
  const { t, lang } = useLang();
  const { status, loading } = useServerStatus();
  const [copied, setCopied] = useState(false);

  const online = Boolean(status?.online);
  const clients = status?.clients ?? 0;
  const max = status?.maxClients ?? 0;
  const pct = max > 0 ? Math.min(100, Math.round((clients / max) * 100)) : 0;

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
      // Fallback for non-secure contexts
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
    <section className="card relative overflow-hidden p-5 sm:p-7" aria-busy={loading}>
      <div className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-black">{t.status.title}</h2>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold ${
            loading
              ? "bg-white/5 text-muted"
              : online
                ? "bg-online/15 text-online ring-1 ring-online/30"
                : "bg-live/15 text-live ring-1 ring-live/30"
          }`}
        >
          <span className={`size-2 rounded-full ${loading ? "bg-muted animate-pulse" : online ? "bg-online animate-pulse" : "bg-live"}`} />
          {loading ? t.status.loading : online ? t.status.online : t.status.offline}
        </span>
      </div>

      <p className="relative mt-3 truncate text-sm text-muted" dir="auto" title={status?.hostname}>
        {status?.hostname ?? "KAYAN CFW"}
      </p>

      <div className="relative mt-6">
        <div className="mb-2 flex items-end justify-between">
          <span className="text-sm font-bold text-muted">{t.status.players}</span>
          <span className="text-3xl font-black tabular-nums" dir="ltr">
            {loading ? "—" : clients}
            <span className="text-lg text-muted">/{loading ? "—" : max}</span>
          </span>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full bg-white/5 ring-1 ring-line"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={clients}
          aria-label={t.status.players}
        >
          <div
            className={`h-full rounded-full transition-[width] duration-700 ${online ? "bg-linear-to-l from-accent to-accent-strong shadow-glow" : "bg-faint"}`}
            style={{ width: `${online ? pct : 0}%` }}
          />
        </div>
      </div>

      <div className="relative mt-6 grid gap-3 sm:grid-cols-2">
        {status?.connectUrl ? (
          <a href={status.connectUrl} className="btn-primary">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            {t.status.connect}
          </a>
        ) : (
          <button className="btn-primary" disabled>{t.status.connect}</button>
        )}
        <button type="button" onClick={copy} disabled={!status?.connectCommand} className="btn-ghost">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V5a2 2 0 0 1 2-2h8" />
          </svg>
          {copied ? t.status.copied : t.status.copy}
        </button>
      </div>

      {status?.connectCommand && (
        <code className="relative mt-3 block truncate rounded-lg bg-black/40 px-3 py-2 text-center text-xs text-muted" dir="ltr">
          {status.connectCommand}
        </code>
      )}

      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-faint">
        <span>
          {t.status.lastUpdated}: <span className="tabular-nums">{updated}</span>
        </span>
        <span>{t.status.autoRefresh}</span>
      </div>

      {status?.source === "mock" && (
        <p className="relative mt-3 rounded-lg border border-dashed border-line px-3 py-2 text-center text-xs text-faint">{t.status.demo}</p>
      )}
    </section>
  );
}
