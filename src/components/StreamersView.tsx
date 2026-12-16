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
  const liveList = useMemo(
    () => all.filter((s) => s.status === "live" && (filter !== "kayan" || s.inKayan)),
    [all, filter],
  );
  const others = useMemo(() => (filter === "all" ? all.filter((s) => s.status !== "live") : []), [all, filter]);

  const liveCount = data?.liveCount ?? 0;
  const kayanCount = data?.kayanLiveCount ?? 0;
  const apiDown = error || data?.source === "error";
  const updated = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })
    : "—";

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: t.streamers.filterAll, count: all.length },
    { key: "live", label: t.streamers.live, count: liveCount },
    { key: "kayan", label: t.streamers.filterKayan, count: kayanCount },
  ];

  return (
    <div className="space-y-10">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4" aria-live="polite">
          <div className="cut grid size-16 shrink-0 place-items-center bg-flame font-display text-3xl font-bold text-black tabular-nums" dir="ltr">
            {loading ? "–" : String(liveCount).padStart(2, "0")}
          </div>
          <div>
            <p className="text-lg font-black sm:text-xl">{loading ? "…" : t.streamers.liveNow(liveCount)}</p>
            <p className="text-xs text-faint">
              {all.length} {t.streamers.total} · {t.streamers.lastUpdated}: <span className="tabular-nums">{updated}</span>
            </p>
          </div>
        </div>

        <div className="flex border border-line-strong bg-panel" role="tablist">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`flex flex-1 items-center justify-center gap-2 border-e border-line px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors last:border-e-0 sm:flex-none ${
                  active ? "bg-flame text-black" : "text-muted hover:bg-panel-2 hover:text-ink"
                }`}
              >
                {tab.key !== "all" && <span className={`size-1.5 rounded-full ${active ? "bg-black" : tab.key === "live" ? "bg-live" : "bg-flame"}`} />}
                {tab.label}
                <span className="font-display tabular-nums opacity-70" dir="ltr">{tab.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {apiDown && <p className="border-s-4 border-live bg-live/10 px-4 py-3 text-sm text-live">{t.streamers.apiError}</p>}
      {data?.source === "mock" && <p className="border border-dashed border-line px-4 py-3 text-center text-xs text-faint">{t.streamers.demo}</p>}

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="cut-lg aspect-[4/5] animate-pulse bg-panel" />
          ))}
        </div>
      ) : (
        <>
          {/* Live section */}
          <section>
            <SectionTitle label={t.streamers.liveSection} count={liveList.length} accent />
            {liveList.length === 0 ? (
              <p className="panel-flat cut px-5 py-8 text-center text-muted">
                {filter === "kayan" ? t.streamers.empty : t.streamers.noneLive}
              </p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {liveList.map((s) => (
                  <StreamerCard key={s.slug} streamer={s} />
                ))}
              </div>
            )}
          </section>

          {/* Everyone else */}
          {others.length > 0 && (
            <section>
              <SectionTitle label={t.streamers.othersSection} count={others.length} />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {others.map((s) => (
                  <StreamerCard key={s.slug} streamer={s} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function SectionTitle({ label, count, accent = false }: { label: string; count: number; accent?: boolean }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 text-xl font-black">
      <span className={`h-5 w-1.5 ${accent ? "bg-live" : "bg-steel/60"}`} />
      {label}
      <span className="font-display text-sm font-bold text-faint" dir="ltr">[{String(count).padStart(2, "0")}]</span>
      <span className="h-px flex-1 bg-line" />
    </h2>
  );
}
