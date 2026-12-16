"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";

export function HomeHero() {
  const { t } = useLang();
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-start">
      <Image
        src="/logo.png"
        alt="KAYAN CFW"
        width={160}
        height={160}
        priority
        className="mb-6 size-28 object-contain drop-shadow-[0_0_40px_rgb(139_92_246/0.45)] sm:size-36"
      />
      <span className="mb-3 inline-flex rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
        {t.hero.kicker}
      </span>
      <h1 className="text-4xl leading-tight font-black sm:text-5xl lg:text-6xl">{t.hero.title}</h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{t.hero.subtitle}</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <a href={siteConfig.links.whitelist} target="_blank" rel="noopener noreferrer" className="btn-primary">
          {t.hero.ctaWhitelist}
        </a>
        <a href={siteConfig.links.rules} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          {t.hero.ctaRules}
        </a>
      </div>
    </div>
  );
}
