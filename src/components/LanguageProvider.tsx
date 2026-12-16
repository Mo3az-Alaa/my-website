"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { dict, type Dict, type Lang } from "@/i18n/dict";

type Ctx = { lang: Lang; t: Dict; toggle: () => void };

const LanguageContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "kayan-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Arabic is the default and is what the server renders.
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read persisted preference once after hydration
    if (saved === "en") setLang("en");
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "ar" ? "en" : "ar";
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return <LanguageContext.Provider value={{ lang, t: dict[lang] as Dict, toggle }}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
