"use client";

import { useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import type { StreamersResponse } from "@/lib/types";
import { useLang } from "./LanguageProvider";
import { StreamerCard } from "./StreamerCard";
import { usePolling } from "./usePolling";

type Filter = "all" | "live" | "kayan";

export function StreamersView() {
  const { t, lang } = useLang();
  const { data, loading, error } = usePolling<StreamersResponse>("/api/streamers", siteConfig.refresh.streamers);
  const [filter, setFilter] = useState<Filter>("all");

  const all = useMemo(() => data?.streamers ?? [], [data]);
  const list = useMemo(() => {
    if (filter === "live") return all.filter((s) => s.status === "live");
    if (filter === "kayan") return all.filter((s) => s.inKayan);
    return all;
  }, [all, filter]);

  const liveCount = data?.liveCount ?? 0;
  const kayanCount = data?.kayanLiveCount ?? 0;
  const apiDown = error || data?.source === "error";
  const updated = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })
    : "—";

  const tabs: { key: Filter; label: string; count: number; dot?: string }[] = [
    { key: "all", label: t.streamers.filterAll, count: all.length },
    { key: "live", label: t.streamers.live, count: liveCount, dot: "bg-live animate-pulse" },
    { key: "kayan", label: t.streamers.filterKayan, count: kayanCount, dot: "bg-gold" },
  ];

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-white/[0.06] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite">
          <p className="flex items-center gap-2.5 text-lg font-black sm:text-xl">
            <span className={`size-2.5 rounded-full ${liveCount > 0 ? "animate-pulse bg-live shadow-[0_0_10px] shadow-live" : "bg-faint"}`} />
            {loading ? "…" : t.streamers.liveNow(liveCount)}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            {t.streamers.lastUpdated}: <span className="tabular-nums">{updated}</span>
          </p>
        </div>

        <div className="glass flex w-full items-center gap-1 overflow-x-auto rounded-full p-1 sm:w-auto" role="tablist">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`flex h-[34px] flex-1 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-xs whitespace-nowrap sm:flex-none ${
                  active ? "glass-active font-semibold text-white" : "font-medium text-neutral-300 hover:text-white"
                }`}
              >
                {tab.dot && <span className={`size-1.5 rounded-full ${tab.dot}`} />}
                {tab.label} <span className="tabular-nums opacity-70">({tab.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {apiDown && (
        <p className="rounded-2xl border border-live/30 bg-live/10 px-4 py-3 text-sm text-live">{t.streamers.apiError}</p>
      )}
      {data?.source === "mock" && (
        <p className="rounded-2xl border border-dashed border-white/10 px-4 py-3 text-center text-xs text-neutral-500">{t.streamers.demo}</p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-video animate-pulse rounded-[10px] border border-white/[0.06] bg-white/[0.03]" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <p className="card-gold p-10 text-center text-neutral-400">{t.streamers.empty}</p>
      ) : (
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <StreamerCard key={s.slug} streamer={s} />
          ))}
        </div>
      )}
    </div>
  );
}
