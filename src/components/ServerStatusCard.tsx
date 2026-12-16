"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

/**
 * Server status: Online/Offline, players/max bar, hostname (FiveM ^codes stripped),
 * Connect + Copy connect, last-updated time. Styled like kayancfw.com feature cards.
 */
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
    <section id="status" className="container-x scroll-mt-24 py-16 sm:py-20" aria-busy={loading}>
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl">
          {t.status.sectionA} <span className="text-gold-gradient">{t.status.sectionB}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-400 sm:text-base">{t.status.sectionSub}</p>
      </div>

      <div className="card-gold mx-auto grid max-w-5xl items-center gap-8 p-5 sm:p-8 lg:grid-cols-2">
        {/* Info */}
        <div className="order-2 space-y-6 lg:order-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl" dir="ltr">
              {t.status.title}
            </h3>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-extrabold ${
                loading
                  ? "border-white/10 bg-white/5 text-muted"
                  : online
                    ? "border-online/30 bg-online/10 text-online"
                    : "border-live/30 bg-live/10 text-live"
              }`}
            >
              <span className={`size-2 rounded-full ${loading ? "animate-pulse bg-muted" : online ? "animate-pulse bg-online" : "bg-live"}`} />
              {loading ? t.status.loading : online ? t.status.online : t.status.offline}
            </span>
          </div>

          <p className="truncate text-sm text-neutral-400" dir="auto" title={status?.hostname}>
            {status?.hostname ?? "KAYAN CFW"}
          </p>

          <div>
            <div className="mb-2.5 flex items-end justify-between">
              <span className="text-sm font-bold text-neutral-300">{t.status.players}</span>
              <span className="text-4xl font-black tabular-nums" dir="ltr">
                {loading ? "—" : clients}
                <span className="text-lg font-bold text-neutral-500"> / {loading ? "—" : max}</span>
              </span>
            </div>
            <div
              className="h-3 overflow-hidden rounded-full border border-white/[0.06] bg-white/[0.04]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={max}
              aria-valuenow={clients}
              aria-label={t.status.players}
            >
              <div
                className={`h-full rounded-full transition-[width] duration-700 ${
                  online ? "bg-linear-to-l from-[#ffd27f] via-gold to-amber shadow-[0_0_18px_rgba(255,187,88,0.55)]" : "bg-faint"
                }`}
                style={{ width: `${online ? pct : 0}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {status?.connectUrl ? (
              <a href={status.connectUrl} className="btn-gold sm:flex-1">
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                {t.status.connect}
              </a>
            ) : (
              <button className="btn-gold sm:flex-1" disabled>{t.status.connect}</button>
            )}
            <button type="button" onClick={copy} disabled={!status?.connectCommand} className="btn-dark sm:flex-1">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h8" />
              </svg>
              {copied ? t.status.copied : t.status.copy}
            </button>
          </div>

          {status?.connectCommand && (
            <code className="block truncate rounded-xl border border-white/[0.06] bg-black/50 px-3 py-2.5 text-center text-xs text-gold-soft" dir="ltr">
              {status.connectCommand}
            </code>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
            <span>
              {t.status.lastUpdated}: <span className="tabular-nums text-neutral-400">{updated}</span>
            </span>
            <span>{t.status.autoRefresh}</span>
          </div>

          {status?.source === "mock" && (
            <p className="rounded-xl border border-dashed border-white/10 px-3 py-2 text-center text-xs text-neutral-500">{t.status.demo}</p>
          )}
        </div>

        {/* Artwork */}
        <div className="relative order-1 aspect-video overflow-hidden rounded-2xl border border-white/[0.08] lg:order-2">
          <Image src="/banner.webp" alt="KAYAN CFW" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
