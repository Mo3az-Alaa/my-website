"use client";

import { useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import type { StreamersResponse } from "@/lib/types";
import { useLang } from "./LanguageProvider";
import { StreamerCard } from "./StreamerCard";
import { usePolling } from "./usePolling";

export function StreamersView() {
  const { t, lang } = useLang();
  const { data, loading, error } = usePolling<StreamersResponse>("/api/streamers", siteConfig.refresh.streamers);
  const [kayanOnly, setKayanOnly] = useState(false);

  const list = useMemo(() => {
    const all = data?.streamers ?? [];
    return kayanOnly ? all.filter((s) => s.inKayan) : all;
  }, [data, kayanOnly]);

  const liveCount = kayanOnly ? (data?.kayanLiveCount ?? 0) : (data?.liveCount ?? 0);
  const apiDown = error || data?.source === "error";
  const updated = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })
    : "—";

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3" aria-live="polite">
          <span className={`size-2.5 rounded-full ${liveCount > 0 ? "bg-live animate-pulse" : "bg-faint"}`} />
          <span className="font-black">{loading ? "…" : t.streamers.liveNow(liveCount)}</span>
          <span className="text-xs text-faint">· {t.streamers.lastUpdated}: {updated}</span>
        </div>

        <label className="flex cursor-pointer select-none items-center gap-3 text-sm font-bold text-muted">
          <span>{t.streamers.filterKayan}</span>
          <button
            type="button"
            role="switch"
            aria-checked={kayanOnly}
            onClick={() => setKayanOnly((v) => !v)}
            className={`relative h-6 w-11 shrink-0 rounded-full border transition ${kayanOnly ? "border-accent bg-accent" : "border-line-strong bg-surface-2"}`}
          >
            <span
              className={`absolute top-0.5 size-4.5 rounded-full bg-white shadow transition-all ${kayanOnly ? "start-[22px]" : "start-0.5"}`}
            />
          </button>
        </label>
      </div>

      {apiDown && (
        <p className="rounded-xl border border-live/30 bg-live/10 px-4 py-3 text-sm text-live">{t.streamers.apiError}</p>
      )}
      {data?.source === "mock" && (
        <p className="rounded-xl border border-dashed border-line px-4 py-3 text-center text-xs text-faint">{t.streamers.demo}</p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card h-56 animate-pulse bg-surface-2/60" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <p className="card p-10 text-center text-muted">{t.streamers.empty}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <StreamerCard key={s.slug} streamer={s} />
          ))}
        </div>
      )}
    </div>
  );
}
