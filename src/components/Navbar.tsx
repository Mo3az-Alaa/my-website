"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";
import { PlayerPill } from "./PlayerPill";

/** Solid HUD-style top bar with underlined tabs. */
export function Navbar() {
  const { t, toggle } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = [
    { href: "/", label: t.nav.home, external: false },
    { href: "/streamers", label: t.nav.streamers, external: false },
    { href: siteConfig.links.rules, label: t.nav.rules, external: true },
    { href: siteConfig.links.whitelist, label: t.nav.whitelist, external: true },
  ];

  const tab = (active: boolean) =>
    `relative flex h-16 items-center px-4 text-sm font-bold transition-colors ${
      active
        ? "text-ink after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-flame"
        : "text-muted hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center gap-2">
        <Link href="/" onClick={() => setOpen(false)} className="me-4 flex shrink-0 items-center gap-2.5" aria-label="KAYAN CFW">
          <Image src="/logo.png" alt="" width={36} height={36} priority className="size-8 object-contain" />
          <span className="font-display text-[15px] leading-none font-bold tracking-[0.2em]" dir="ltr">
            <span className="text-steel">KAYAN</span> <span className="text-flame">CFW</span>
          </span>
        </Link>

        <nav className="hidden items-center md:flex" aria-label="Main">
          {items.map((it) =>
            it.external ? (
              <a key={it.href} href={it.href} target="_blank" rel="noopener noreferrer" className={tab(false)}>
                {it.label}
                <svg viewBox="0 0 24 24" className="ms-1 size-3 opacity-50 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            ) : (
              <Link key={it.href} href={it.href} className={tab(pathname === it.href)}>
                {it.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <PlayerPill />
          <button
            type="button"
            onClick={toggle}
            aria-label={t.langToggleLabel}
            className="cut-sm grid size-10 place-items-center border border-line-strong bg-panel-2 font-display text-xs font-bold text-steel transition hover:border-flame/60 hover:text-flame-2"
          >
            {t.langToggle}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t.menu}
            className="cut-sm grid size-10 place-items-center border border-line-strong bg-panel-2 text-ink md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h10M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-void md:hidden" aria-label="Mobile">
          <ul className="container-x grid grid-cols-2 gap-2 py-3">
            {items.map((it) => {
              const active = !it.external && pathname === it.href;
              const cls = `cut-sm flex items-center justify-between border px-4 py-3.5 text-sm font-bold ${
                active ? "border-flame/60 bg-flame/10 text-flame-2" : "border-line bg-panel text-ink"
              }`;
              return (
                <li key={it.href}>
                  {it.external ? (
                    <a href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {it.label} <span className="text-muted">↗</span>
                    </a>
                  ) : (
                    <Link href={it.href} onClick={() => setOpen(false)} className={cls}>
                      {it.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
