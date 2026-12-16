"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLang } from "./LanguageProvider";

export function Footer() {
  const { t } = useLang();
  const socials = [
    { label: "Discord", href: siteConfig.links.discord },
    { label: "Kick", href: siteConfig.links.kick },
    { label: "TikTok", href: siteConfig.links.tiktok },
    { label: "YouTube", href: siteConfig.links.youtube },
  ].filter((s) => s.href);

  return (
    <footer className="mt-24 border-t border-line bg-surface/40">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={44} height={44} className="size-11 object-contain" />
            <span className="text-lg font-black" dir="ltr">
              KAYAN <span className="text-accent">CFW</span>
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-black text-ink">{t.footer.links}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-accent" href="/">{t.nav.home}</Link></li>
            <li><Link className="hover:text-accent" href="/streamers">{t.nav.streamers}</Link></li>
            <li><a className="hover:text-accent" href={siteConfig.links.rules} target="_blank" rel="noopener noreferrer">{t.nav.rules}</a></li>
            <li><a className="hover:text-accent" href={siteConfig.links.whitelist} target="_blank" rel="noopener noreferrer">{t.nav.whitelist}</a></li>
          </ul>
        </div>

        {socials.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-black text-ink">Social</h3>
            <ul className="space-y-2 text-sm text-muted">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="hover:text-accent" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-faint sm:flex-row">
          <span>
            © <span dir="ltr">{siteConfig.name}</span> — {t.footer.rights}
          </span>
          <span>{t.footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
