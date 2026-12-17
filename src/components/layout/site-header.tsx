"use client";
import { useEffect, useState } from "react";
import SiteLogo from "./site-logo";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const LINKS = [
  { label: "Salon Work", href: "#salon-work" },
  { label: "Services", href: "#services" },
  { label: "Menu", href: "#prices" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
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
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-gold/50 bg-cream/95 backdrop-blur-md transition-shadow duration-300 ${scrolled || open ? "shadow-lg shadow-brown/10" : ""}`}>
      <div className="site-container flex items-center justify-between py-2.5">
        <SiteLogo dark />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="type-nav text-ink/80 transition-colors hover:text-brand">{l.label}</a>
          ))}
          <a href={SENSA.phoneHref} className="type-nav text-brand">{SENSA.phoneDisplay}</a>
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button-sm !px-6 !py-3">Book Now</a>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 text-ink lg:hidden">
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true"><path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
      {open && (
        <nav className="site-container flex flex-col gap-1 pb-5 lg:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="type-nav border-b border-line py-3 text-ink">{l.label}</a>
          ))}
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button-sm mt-4">Book on WhatsApp</a>
          <a href={SENSA.phoneHref} className="btn-outline type-button-sm mt-2">Call {SENSA.phoneDisplay}</a>
        </nav>
      )}
    </header>
  );
}
