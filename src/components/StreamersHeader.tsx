"use client";

import Image from "next/image";
import { useLang } from "./LanguageProvider";

export function StreamersHeader() {
  const { t } = useLang();
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute -end-16 -top-16 size-80 opacity-[0.07] sm:size-[420px]" aria-hidden>
        <Image src="/logo.png" alt="" fill sizes="420px" className="object-contain" />
      </div>
      <div className="container-x relative py-12 sm:py-16">
        <span className="kicker" dir="ltr">
          <span className="h-px w-8 bg-flame" /> {t.streamers.kicker}
        </span>
        <h1 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
          <span className="text-flame">{t.streamers.title}</span>
        </h1>
        <p className="mt-3 max-w-xl text-muted">{t.streamers.subtitle}</p>
      </div>
      <div className="stripes h-1.5 w-full opacity-40" />
    </header>
  );
}
