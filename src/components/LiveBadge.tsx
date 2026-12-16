"use client";

import type { StreamStatus } from "@/lib/types";
import { useLang } from "./LanguageProvider";

type Props = { status: StreamStatus; className?: string };

/** LIVE / OFFLINE / UNKNOWN pill. */
export function LiveBadge({ status, className = "" }: Props) {
  const { t } = useLang();
  const styles: Record<StreamStatus, string> = {
    live: "bg-live text-white",
    offline: "bg-black/60 text-muted border border-line",
    unknown: "bg-black/60 text-faint border border-line border-dashed",
  };
  const label = { live: t.streamers.live, offline: t.streamers.offline, unknown: t.streamers.unknown }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-extrabold tracking-wide uppercase ${styles[status]} ${className}`}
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
