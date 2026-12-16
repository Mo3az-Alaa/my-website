"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";

function Ext() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60" aria-hidden>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

/** Footer in the style of kayancfw.com (gold-edged rounded panel + outlined wordmark). */
export function Footer() {
  const { t } = useLang();
  const linkCls = "inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-muted transition-all duration-200 hover:text-white";

  const ext = [
    {
      title: t.footer.community,
      items: [
        { label: t.footer.discord, href: siteConfig.links.discord },
        { label: t.footer.instagram, href: siteConfig.links.instagram },
        { label: t.footer.tiktok, href: siteConfig.links.tiktok },
        { label: t.footer.support, href: siteConfig.links.discord },
      ],
    },
    {
      title: t.footer.world,
      items: [
        { label: t.footer.store, href: siteConfig.links.store },
        { label: t.footer.connect, href: `https://cfx.re/join/${siteConfig.defaultCfxCode}` },
        { label: "YouTube", href: siteConfig.links.youtube },
      ],
    },
  ];

  return (
    <footer
      className="relative mx-auto mt-24 w-[calc(100%-24px)] max-w-[1420px] overflow-hidden rounded-t-[40px] border border-b-0 border-amber/30 bg-black pt-16 sm:w-[calc(100%-48px)] sm:pt-[75px]"
      style={{ boxShadow: "0 -8px 30px rgba(0,0,0,0.7), 0 -2px 15px rgba(245,158,11,0.08)" }}
    >
      <div className="mx-auto max-w-[1300px] px-6 sm:px-8">
        <div className="mb-14 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="flex flex-col">
            <h4 className="mb-5 text-[1.15rem] font-extrabold tracking-tight text-white">{t.footer.site}</h4>
            <ul className="flex flex-col gap-3.5">
              <li><Link href="/" className={linkCls}>{t.nav.home}</Link></li>
              <li><Link href="/streamers" className={linkCls}>{t.nav.streamers}</Link></li>
              <li><a href={siteConfig.links.rules} target="_blank" rel="noopener noreferrer" className={linkCls}>{t.nav.rules}</a></li>
              <li><a href={siteConfig.links.whitelist} target="_blank" rel="noopener noreferrer" className={linkCls}>{t.nav.whitelist}</a></li>
            </ul>
          </div>

          {ext.map((col) => (
            <div key={col.title} className="flex flex-col">
              <h4 className="mb-5 text-[1.15rem] font-extrabold tracking-tight text-white">{col.title}</h4>
              <ul className="flex flex-col gap-3.5">
                {col.items.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      <span>{it.label}</span>
                      <Ext />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col lg:items-end">
            <div className="mb-4 flex items-center gap-2.5" dir="ltr">
              <Image src="/logo.png" alt="" width={36} height={36} className="size-9 object-contain drop-shadow-[0_0_14px_rgba(255,187,88,0.4)]" />
              <span className="font-display text-lg font-bold tracking-[0.12em] text-gold">KAYAN CFW</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted lg:text-end">{t.footer.tagline}</p>
          </div>
        </div>

        <div className="relative mb-6 flex justify-center">
          <div className="absolute inset-x-[10%] top-1/2 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
          <span className="relative rounded-full border border-white/10 bg-black px-4 py-1 font-display text-[10px] font-bold tracking-[0.25em] text-neutral-300" dir="ltr">
            KAYAN CFW
          </span>
        </div>

        <div className="flex flex-col items-center gap-3 pb-6 text-xs text-neutral-500">
          <span>
            {t.footer.rights} © 2026 <span className="font-bold text-white" dir="ltr">KAYAN CFW</span>
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-bold text-neutral-300 hover:text-white"
          >
            {t.footer.top}
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M6 15l6-6 6 6" /></svg>
          </button>
        </div>
      </div>

      <div
        className="pointer-events-none -mb-[3vw] text-center font-display text-[15vw] leading-none font-bold text-outline select-none lg:text-[200px]"
        dir="ltr"
        aria-hidden
      >
        KAYAN CFW
      </div>
    </footer>
  );
}
