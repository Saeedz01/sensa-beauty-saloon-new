"use client";
import { useEffect, useState } from "react";
import SiteLogo from "./site-logo";
import { BOOK_LINK, SENSA, whatsappLink } from "@/lib/sensa-services";

const LINKS = [
  { label: "Treatments", href: "#services" },
  { label: "Inside SenSa", href: "#salon-work" },
  { label: "Price Menu", href: "#prices" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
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
    <>
      <div className="bg-brand text-cream">
        <a
          href={whatsappLink("Hello SenSa Beauty & Spa, I would like to book a massage with complimentary red light therapy.")}
          target="_blank" rel="noreferrer"
          className="site-container type-caption flex items-center justify-center gap-2 py-2 text-center tracking-wide"
        >
          <span className="hidden sm:inline">Complimentary 20-minute red light therapy with every massage</span>
          <span className="sm:hidden">Free red light with every massage</span>
          <span aria-hidden="true" className="text-gold-light">→</span>
        </a>
      </div>
      <header className={`sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur-md transition-shadow duration-300 ${scrolled || open ? "shadow-lg shadow-brown/10" : ""}`}>
        <div className="site-container flex items-center justify-between py-2.5">
          <SiteLogo dark />
          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="type-nav text-ink/75 transition-colors hover:text-brand">{l.label}</a>
            ))}
            <a href={SENSA.phoneHref} className="type-nav text-brand">{SENSA.phoneDisplay}</a>
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button-sm !px-6 !py-3">Book Now</a>
          </nav>
          <div className="flex items-center gap-3 xl:hidden">
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button-sm !px-5 !py-2.5">Book</a>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-ink">
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true"><path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="site-container flex flex-col gap-1 pb-5 xl:hidden" aria-label="Mobile">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="type-nav border-b border-line py-3 text-ink">{l.label}</a>
            ))}
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button-sm mt-4">Book on WhatsApp</a>
            <a href={SENSA.phoneHref} className="btn-outline type-button-sm mt-2">Call {SENSA.phoneDisplay}</a>
          </nav>
        )}
      </header>
    </>
  );
}
