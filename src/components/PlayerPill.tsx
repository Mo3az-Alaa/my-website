"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

/** Live player-count pill shown in the navbar on every page (gold glass button style). */
export function PlayerPill() {
  const { t } = useLang();
  const { status, loading } = useServerStatus();
  const online = Boolean(status?.online);

  return (
    <Link
      href="/#status"
      className="btn-gold h-[38px] gap-2 px-4 text-xs tabular-nums sm:text-[13px]"
      title={online ? t.status.online : t.status.offline}
      aria-live="polite"
    >
      <span
        className={`size-2 rounded-full ${
          loading ? "animate-pulse bg-faint" : online ? "bg-online shadow-[0_0_10px] shadow-online" : "bg-live"
        }`}
      />
      {loading ? (
        <span className="text-muted">…</span>
      ) : online ? (
        <span dir="ltr" className="font-black">
          {status!.clients}
          <span className="font-semibold text-gold/60">/{status!.maxClients}</span>
        </span>
      ) : (
        <span>{t.status.offline}</span>
      )}
    </Link>
  );
}
