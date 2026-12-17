"use client";
import { useEffect, useState } from "react";
import SiteLogo from "./site-logo";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const LINKS = [
  { label: "Ritual", href: "#ritual" },
  { label: "Services", href: "#services" },
  { label: "Prices", href: "#prices" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-ink/90 backdrop-blur-md shadow-lg shadow-black/30" : "bg-transparent"}`}>
      <div className="site-container flex items-center justify-between py-3">
        <SiteLogo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="type-nav text-cream/85 transition-colors hover:text-gold-light">{l.label}</a>
          ))}
          <a href={SENSA.phoneHref} className="type-nav text-gold-light">{SENSA.phoneDisplay}</a>
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-gold type-button-sm !px-6 !py-3">Book Now</a>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/40 text-cream lg:hidden">
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true"><path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
      {open && (
        <nav className="site-container flex flex-col gap-1 pb-5 lg:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="type-nav border-b border-cream/10 py-3 text-cream">{l.label}</a>
          ))}
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-gold type-button-sm mt-4">Book on WhatsApp</a>
          <a href={SENSA.phoneHref} className="btn-ghost type-button-sm mt-2">Call {SENSA.phoneDisplay}</a>
        </nav>
      )}
    </header>
  );
}
