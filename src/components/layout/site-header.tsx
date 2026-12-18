"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import SiteLogo from "./site-logo";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Price Menu", href: "/#prices" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b border-hairline bg-porcelain/95 backdrop-blur-md transition-shadow duration-300 ${scrolled || open ? "shadow-sm shadow-black/5" : ""}`}>
      <div className="site-container flex items-center justify-between py-3">
        <SiteLogo dark />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="type-nav text-ink/70 transition-colors hover:text-brand">{l.label}</Link>
          ))}
          <a href={SENSA.phoneHref} className="type-nav text-brand">{SENSA.phoneDisplay}</a>
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand uppercase tracking-[.14em] text-white transition-colors hover:bg-brand-dark type-button-sm min-h-11 px-6 py-2.5">Book Now</a>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand uppercase tracking-[.14em] text-white transition-colors hover:bg-brand-dark type-button-sm min-h-11 px-5 py-2.5">Book</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/30 text-brand">
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true"><path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="site-container flex flex-col pb-6 lg:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="type-nav border-b border-hairline py-4 text-ink">{l.label}</Link>
          ))}
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand uppercase tracking-[.14em] text-white transition-colors hover:bg-brand-dark type-button-sm mt-5 min-h-13 px-9 py-4">Book on WhatsApp</a>
          <a href={SENSA.phoneHref} className="inline-flex min-h-13 items-center justify-center rounded-full border border-brand px-9 py-4 uppercase tracking-[.14em] text-brand transition-colors hover:bg-sand type-button-sm mt-3">Call {SENSA.phoneDisplay}</a>
        </nav>
      )}
    </header>
  );
}
