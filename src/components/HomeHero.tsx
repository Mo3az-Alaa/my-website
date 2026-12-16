"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";
import { ServerStatusCard } from "./ServerStatusCard";

/** Split hero: headline + CTAs on one side, live HUD status panel on the other. */
export function HomeHero() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden">
      {/* Giant K watermark + flame glow */}
      <div className="pointer-events-none absolute -end-24 -top-10 size-[520px] opacity-[0.07] sm:size-[720px]" aria-hidden>
        <Image src="/logo.png" alt="" fill sizes="720px" className="object-contain" />
      </div>
      <div className="pointer-events-none absolute -start-40 top-1/3 size-[520px] rounded-full bg-flame/15 blur-[140px]" aria-hidden />

      <div className="container-x relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <span className="kicker" dir="ltr">
            <span className="h-px w-8 bg-flame" /> {t.hero.kicker}
          </span>
          <h1 className="mt-5 text-5xl leading-[1.05] font-black sm:text-6xl lg:text-7xl">
            <span className="block text-steel">{t.hero.titleA}</span>
            <span className="block text-flame">{t.hero.titleB}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.links.whitelist} target="_blank" rel="noopener noreferrer" className="btn-flame">
              {t.hero.ctaWhitelist}
              <svg viewBox="0 0 24 24" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href={siteConfig.links.rules} target="_blank" rel="noopener noreferrer" className="btn-steel">
              {t.hero.ctaRules}
            </a>
          </div>

          <div className="mt-8 inline-flex items-center gap-3 text-xs text-faint">
            <span className="stripes h-3 w-10 opacity-60" />
            <span>
              {t.hero.code}: <span className="font-mono font-bold text-steel" dir="ltr">cfx.re/join/{siteConfig.defaultCfxCode}</span>
            </span>
          </div>
        </div>

        <ServerStatusCard />
      </div>

      <Marquee />
      <QuickLinks />
    </section>
  );
}

function Marquee() {
  const words = ["KAYAN CFW", "SERIOUS ROLEPLAY", "FIVEM", `CFX.RE/JOIN/${siteConfig.defaultCfxCode.toUpperCase()}`, "DISCORD.GG/KYN", "كيان"];
  const row = [...words, ...words];
  return (
    <div className="relative -rotate-1 border-y border-flame/40 bg-flame py-3 text-black" dir="ltr" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 font-display text-sm font-bold tracking-[0.25em] whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w} <span className="inline-block size-2 rotate-45 bg-black" />
          </span>
        ))}
      </div>
    </div>
  );
}

function QuickLinks() {
  const { t } = useLang();
  const hrefs = [siteConfig.links.rules, siteConfig.links.whitelist, siteConfig.links.discord, "/streamers"];

  return (
    <div className="container-x py-16 sm:py-20">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-black sm:text-3xl">
        <span className="h-6 w-1.5 bg-flame" /> {t.quick.title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.quick.items.map((it, i) => {
          const internal = hrefs[i].startsWith("/");
          const inner = (
            <>
              <span className="font-display text-4xl font-bold text-white/[0.08] transition-colors group-hover:text-flame/40" dir="ltr">
                {it.n}
              </span>
              <span className="mt-6 block text-lg font-extrabold text-ink">{it.title}</span>
              <span className="mt-1 block text-sm text-muted">{it.desc}</span>
              <span className="absolute end-5 top-5 text-faint transition-all group-hover:text-flame rtl:-scale-x-100">↗</span>
              <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-flame transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" />
            </>
          );
          const cls = "panel-flat cut group relative block overflow-hidden p-5 transition-colors hover:bg-panel-2";
          return internal ? (
            <Link key={it.n} href={hrefs[i]} className={cls}>{inner}</Link>
          ) : (
            <a key={it.n} href={hrefs[i]} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
          );
        })}
      </div>
    </div>
  );
}
