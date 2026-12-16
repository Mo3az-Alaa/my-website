"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

/** Live player-count chip shown in the navbar on every page. */
export function PlayerPill() {
  const { t } = useLang();
  const { status, loading } = useServerStatus();
  const online = Boolean(status?.online);

  return (
    <Link
      href="/#status"
      className="cut-sm flex h-10 items-center gap-2.5 border border-line-strong bg-panel-2 ps-3 pe-3.5 font-display text-[13px] font-bold tabular-nums transition hover:border-flame/60"
      title={online ? t.status.online : t.status.offline}
      aria-live="polite"
    >
      <span className="relative flex size-2">
        {online && <span className="absolute inline-flex size-full animate-ping rounded-full bg-online opacity-60" />}
        <span className={`relative inline-flex size-2 rounded-full ${loading ? "animate-pulse bg-faint" : online ? "bg-online" : "bg-live"}`} />
      </span>
      {loading ? (
        <span className="text-muted">···</span>
      ) : online ? (
        <span dir="ltr" className="text-ink">
          {status!.clients}
          <span className="text-faint">/{status!.maxClients}</span>
        </span>
      ) : (
        <span className="text-live">{t.status.offline}</span>
      )}
    </Link>
  );
}
