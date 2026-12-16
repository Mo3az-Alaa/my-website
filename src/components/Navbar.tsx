"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";
import { PlayerPill } from "./PlayerPill";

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

  const linkCls = (active: boolean) =>
    `rounded-lg px-3 py-2 text-sm font-bold transition ${active ? "text-ink bg-white/[0.06]" : "text-muted hover:text-ink hover:bg-white/[0.04]"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/75 backdrop-blur-xl">
      <nav className="container-x flex h-16 items-center gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="KAYAN CFW" width={40} height={40} priority className="size-10 object-contain" />
          <span className="hidden text-base font-black tracking-wide sm:inline" dir="ltr">
            KAYAN <span className="text-accent">CFW</span>
          </span>
        </Link>

        <ul className="ms-4 hidden items-center gap-1 md:flex">
          {items.map((it) => (
            <li key={it.href}>
              {it.external ? (
                <a href={it.href} target="_blank" rel="noopener noreferrer" className={linkCls(false)}>
                  {it.label}
                </a>
              ) : (
                <Link href={it.href} className={linkCls(pathname === it.href)}>
                  {it.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="ms-auto flex items-center gap-2">
          <PlayerPill />
          <button
            type="button"
            onClick={toggle}
            aria-label={t.langToggleLabel}
            className="grid size-9 place-items-center rounded-lg border border-line bg-surface-2 text-xs font-black text-muted transition hover:text-ink hover:border-line-strong"
          >
            {t.langToggle}
          </button>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-line bg-surface-2 text-muted md:hidden"
            aria-label={t.menu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line md:hidden">
          <ul className="container-x flex flex-col gap-1 py-3">
            {items.map((it) => (
              <li key={it.href}>
                {it.external ? (
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className={`block ${linkCls(false)}`}>
                    {it.label}
                  </a>
                ) : (
                  <Link href={it.href} onClick={() => setOpen(false)} className={`block ${linkCls(pathname === it.href)}`}>
                    {it.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
