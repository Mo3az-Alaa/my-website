"use client";

import type { StreamStatus } from "@/lib/types";
import { useLang } from "./LanguageProvider";

type Props = { status: StreamStatus; className?: string };

/** LIVE / OFFLINE / UNKNOWN glass pill. */
export function LiveBadge({ status, className = "" }: Props) {
  const { t } = useLang();
  const styles: Record<StreamStatus, string> = {
    live: "bg-live/90 text-white border-white/20 shadow-[0_4px_18px_rgba(239,68,68,0.45)]",
    offline: "bg-black/55 text-neutral-300 border-white/15",
    unknown: "bg-black/55 text-neutral-500 border-dashed border-white/15",
  };
  const label = { live: t.streamers.live, offline: t.streamers.offline, unknown: t.streamers.unknown }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase backdrop-blur-xl ${styles[status]} ${className}`}
    >
      {status === "live" ? (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-white" />
        </span>
      ) : (
        <span className={`size-1.5 rounded-full ${status === "offline" ? "bg-neutral-500" : "bg-neutral-700"}`} />
      )}
      {label}
    </span>
  );
}
