"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";
import { PlayerPill } from "./PlayerPill";

/** Floating glass-pill navbar, same pattern as kayancfw.com. */
export function Navbar() {
  const { t, toggle } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { href: "/", label: t.nav.home, external: false },
    { href: "/streamers", label: t.nav.streamers, external: false },
    { href: siteConfig.links.rules, label: t.nav.rules, external: true },
    { href: siteConfig.links.whitelist, label: t.nav.whitelist, external: true },
  ];

  const pill = (active: boolean) =>
    `relative flex h-[34px] shrink-0 items-center justify-center rounded-full px-4 text-[13px] whitespace-nowrap select-none ${
      active ? "glass-active font-bold text-white" : "font-medium text-neutral-300 transition-colors hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-void/70 backdrop-blur-xl" : ""}`}
    >
      <div className="container-x flex h-[72px] items-center gap-3">
        {/* Start side: logo + nav pill */}
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-2" aria-label="KAYAN CFW">
          <Image src="/logo.png" alt="KAYAN CFW" width={40} height={40} priority className="size-9 object-contain drop-shadow-[0_0_14px_rgba(255,187,88,0.35)]" />
          <span className="hidden font-display text-sm font-bold tracking-[0.18em] text-white lg:inline" dir="ltr">
            KAYAN <span className="text-gold">CFW</span>
          </span>
        </Link>

        <nav className="glass hidden items-center gap-1 rounded-full p-1 md:flex" aria-label="Main">
          {items.map((it) =>
            it.external ? (
              <a key={it.href} href={it.href} target="_blank" rel="noopener noreferrer" className={pill(false)}>
                {it.label}
              </a>
            ) : (
              <Link key={it.href} href={it.href} className={pill(pathname === it.href)}>
                {it.label}
              </Link>
            ),
          )}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="glass flex h-[38px] items-center gap-2 rounded-full px-4 text-[13px] font-bold text-white md:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
          {t.menu}
        </button>

        {/* End side: live players + language */}
        <div className="ms-auto flex items-center gap-2">
          <PlayerPill />
          <button
            type="button"
            onClick={toggle}
            aria-label={t.langToggleLabel}
            className="glass grid size-[38px] place-items-center rounded-full text-xs font-black text-neutral-300 transition hover:text-gold"
          >
            {t.langToggle}
          </button>
        </div>
      </div>

      {open && (
        <div className="container-x pb-4 md:hidden">
          <ul className="glass flex flex-col gap-1 rounded-3xl p-2">
            {items.map((it) => (
              <li key={it.href}>
                {it.external ? (
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className="block rounded-2xl px-4 py-3 text-sm font-bold text-neutral-300 hover:bg-white/5 hover:text-white">
                    {it.label}
                  </a>
                ) : (
                  <Link
                    href={it.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-sm font-bold ${pathname === it.href ? "glass-active text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"}`}
                  >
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
