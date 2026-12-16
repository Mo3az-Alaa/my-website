"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

/** Small live player-count pill shown in the navbar on every page. */
export function PlayerPill() {
  const { t } = useLang();
  const { status, loading } = useServerStatus();
  const online = Boolean(status?.online);

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-bold tabular-nums"
      title={online ? t.status.online : t.status.offline}
      aria-live="polite"
    >
      <span className={`size-2 rounded-full ${loading ? "bg-faint animate-pulse" : online ? "bg-online shadow-[0_0_8px] shadow-online" : "bg-live"}`} />
      {loading ? (
        <span className="text-muted">…</span>
      ) : online ? (
        <span dir="ltr">
          {status!.clients}
          <span className="text-muted">/{status!.maxClients}</span>
        </span>
      ) : (
        <span className="text-muted">{t.status.offline}</span>
      )}
    </Link>
  );
}
