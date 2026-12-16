"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";
import { useServerStatus } from "./ServerStatusProvider";

/** Full-bleed hero (kayancfw.com artwork) + live stats strip. */
export function HomeHero() {
  const { t } = useLang();
  const { status, loading } = useServerStatus();

  const stats = [
    {
      href: status?.connectUrl?.includes("cfx.re/join/") ? status.connectUrl.replace("fivem://connect/", "https://") : siteConfig.mainSite,
      icon: "/icon-server.webp",
      value: loading ? "—" : status?.online ? String(status.clients) : "0",
      unit: status?.maxClients ? `/ ${status.maxClients}` : "",
      label: t.stats.players,
      accent: false,
    },
    { href: siteConfig.links.discord, icon: "/icon-discord.webp", value: "KYN", unit: t.stats.discordSub, label: t.stats.discord, accent: true },
    { href: siteConfig.links.discord, icon: "/icon-support.webp", value: "24/7", unit: t.stats.supportSub, label: t.stats.support, accent: true },
  ];

  return (
    <section className="relative">
      {/* Artwork */}
      <div className="relative mt-[64px] aspect-[1886/834] w-full overflow-hidden sm:mt-0 sm:aspect-auto sm:h-[62vh] lg:h-[74vh]">
        <Image
          src="/hero.webp"
          alt="KAYAN CFW"
          fill
          priority
          sizes="100vw"
          className="object-contain sm:object-cover sm:object-top"
        />
        <div className="absolute inset-0 bg-linear-to-b from-void/10 via-transparent to-void" />
      </div>

      {/* Stats strip */}
      <div className="container-x relative z-10 -mt-4 sm:-mt-20">
        <div className="card-dark relative grid grid-cols-3 divide-x divide-white/[0.08] overflow-hidden rtl:divide-x-reverse">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
          {stats.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-1 px-2 py-3 text-center transition-colors hover:bg-white/[0.04] sm:flex-row-reverse sm:justify-between sm:px-5 sm:py-4 sm:text-start"
            >
              <Image src={s.icon} alt="" width={80} height={80} className="size-8 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] sm:size-16 md:size-20" />
              <div className="min-w-0">
                <div className="flex items-baseline justify-center gap-1.5 sm:justify-start">
                  <span className="text-base font-black tracking-tight text-white sm:text-2xl md:text-3xl" dir="ltr">
                    {s.value}
                  </span>
                  <span className={`text-[10px] font-semibold sm:text-sm ${s.accent ? "text-gold" : "text-neutral-400"}`} dir="auto">
                    {s.unit}
                  </span>
                </div>
                <div className="truncate text-[11px] font-bold text-neutral-200 transition-colors group-hover:text-white sm:text-base">
                  {s.label}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Headline */}
      <div className="container-x pt-20 pb-6 text-center sm:pt-28">
        <h1 className="text-4xl leading-tight font-black sm:text-5xl lg:text-6xl">
          {t.hero.titleA} <span className="text-gold-gradient">{t.hero.titleB}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">{t.hero.subtitle}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={siteConfig.links.whitelist} target="_blank" rel="noopener noreferrer" className="btn-gold">
            {t.hero.ctaWhitelist}
            <svg viewBox="0 0 24 24" className="size-4 ltr:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M15 6l-6 6 6 6" /></svg>
          </a>
          <a href={siteConfig.links.rules} target="_blank" rel="noopener noreferrer" className="btn-dark">
            {t.hero.ctaRules}
          </a>
        </div>
      </div>
    </section>
  );
}
