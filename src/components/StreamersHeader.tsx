"use client";

import { useLang } from "./LanguageProvider";

export function StreamersHeader() {
  const { t } = useLang();
  return (
    <header className="mb-8 text-center sm:text-start">
      <h1 className="text-3xl font-black sm:text-4xl">{t.streamers.title}</h1>
      <p className="mt-2 text-muted">{t.streamers.subtitle}</p>
    </header>
  );
}
