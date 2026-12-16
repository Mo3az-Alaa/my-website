"use client";

import type { StreamStatus } from "@/lib/types";
import { useLang } from "./LanguageProvider";

type Props = { status: StreamStatus; className?: string };

/** Angular LIVE / OFFLINE / UNKNOWN tag. */
export function LiveBadge({ status, className = "" }: Props) {
  const { t } = useLang();
  const styles: Record<StreamStatus, string> = {
    live: "bg-live text-white shadow-[0_6px_20px_rgba(255,59,59,0.45)]",
    offline: "bg-white/[0.06] text-muted",
    unknown: "bg-white/[0.03] text-faint outline outline-1 -outline-offset-1 outline-dashed outline-white/15",
  };
  const label = { live: t.streamers.live, offline: t.streamers.offline, unknown: t.streamers.unknown }[status];

  return (
    <span
      className={`cut-sm inline-flex items-center gap-1.5 px-2.5 py-1 font-display text-[11px] font-bold tracking-widest uppercase ${styles[status]} ${className}`}
    >
      {status === "live" && (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-white" />
        </span>
      )}
      {label}
    </span>
  );
}
