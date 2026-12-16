"use client";

import Image from "next/image";
import { useLang } from "./LanguageProvider";

/** Page header in the style of kayancfw.com/creators. */
export function StreamersHeader() {
  const { t } = useLang();
  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/banner.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-linear-to-b from-void/40 via-void/70 to-void" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-10 text-center font-display text-[18vw] leading-none font-bold text-outline select-none sm:text-[12vw]"
        dir="ltr"
        aria-hidden
      >
        CREATORS
      </div>
      <div className="container-x relative pt-36 pb-14 text-center sm:pt-44 sm:pb-20">
        <span className="mb-4 inline-flex rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-bold text-gold">
          {t.streamers.kicker}
        </span>
        <h1 className="text-5xl font-black tracking-wide sm:text-6xl lg:text-7xl">
          <span className="text-gold-gradient drop-shadow-[0_0_30px_rgba(255,187,88,0.35)]">{t.streamers.title}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#FFBB58]/70 sm:text-base">{t.streamers.subtitle}</p>
      </div>
    </header>
  );
}
