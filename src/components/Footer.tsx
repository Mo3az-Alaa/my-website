"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";

/** Compact HUD footer. */
export function Footer() {
  const { t } = useLang();
  const link = "text-sm text-muted transition-colors hover:text-flame-2";

  const community = [
    { label: t.footer.discord, href: siteConfig.links.discord },
    { label: t.footer.instagram, href: siteConfig.links.instagram },
    { label: t.footer.tiktok, href: siteConfig.links.tiktok },
    { label: t.footer.youtube, href: siteConfig.links.youtube },
    { label: t.footer.store, href: siteConfig.links.store },
  ];

  return (
    <footer className="relative mt-20 border-t border-line bg-panel">
      <div className="bg-flame absolute inset-x-0 top-0 h-[2px]" />
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={44} height={44} className="size-11 object-contain" />
            <span className="font-display text-lg font-bold tracking-[0.2em]" dir="ltr">
              <span className="text-steel">KAYAN</span> <span className="text-flame">CFW</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          <a
            href={`https://cfx.re/join/${siteConfig.defaultCfxCode}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cut-sm mt-5 inline-flex items-center gap-2 border border-line-strong bg-black/40 px-3 py-2 font-mono text-xs text-steel transition hover:border-flame/60 hover:text-flame-2"
            dir="ltr"
          >
            <span className="text-flame">&gt;</span> connect cfx.re/join/{siteConfig.defaultCfxCode}
          </a>
        </div>

        <div>
          <h4 className="kicker mb-4">{t.footer.site}</h4>
          <ul className="space-y-2.5">
            <li><Link href="/" className={link}>{t.nav.home}</Link></li>
            <li><Link href="/streamers" className={link}>{t.nav.streamers}</Link></li>
            <li><a href={siteConfig.links.rules} target="_blank" rel="noopener noreferrer" className={link}>{t.nav.rules} ↗</a></li>
            <li><a href={siteConfig.links.whitelist} target="_blank" rel="noopener noreferrer" className={link}>{t.nav.whitelist} ↗</a></li>
          </ul>
        </div>

        <div>
          <h4 className="kicker mb-4">{t.footer.community}</h4>
          <ul className="space-y-2.5">
            {community.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={link}>{c.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex items-center justify-between gap-3 py-4 text-xs text-faint">
          <span>
            © 2026 <span className="font-bold text-steel" dir="ltr">KAYAN CFW</span> — {t.footer.rights}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t.footer.top}
            className="cut-sm grid size-9 place-items-center border border-line-strong text-muted transition hover:border-flame/60 hover:text-flame-2"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M6 15l6-6 6 6" /></svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
