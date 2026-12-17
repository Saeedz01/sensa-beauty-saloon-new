import SiteLogo from "./site-logo";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="gold-rule" />
      <div className="site-container grid gap-10 py-16 md:grid-cols-3">
        <div>
          <SiteLogo />
          <p className="type-body-sm mt-5 max-w-xs text-cream/70">
            {SENSA.tagline}. Threading, facials, massage, lashes and
            permanent make up by a licensed aesthetician in Ozone Park.
          </p>
        </div>
        <div>
          <p className="type-eyebrow text-gold">Visit</p>
          <p className="type-body mt-4 text-cream/85">
            {SENSA.addressLines[0]}<br />{SENSA.addressLines[1]}
          </p>
          <a href={SENSA.mapLink} target="_blank" rel="noreferrer" className="type-label mt-3 inline-block text-gold-light underline underline-offset-4">Open in Google Maps</a>
        </div>
        <div>
          <p className="type-eyebrow text-gold">Book</p>
          <a href={SENSA.phoneHref} className="type-h4 mt-4 block text-cream">{SENSA.phoneDisplay}</a>
          <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-gold type-button-sm mt-5">Book on WhatsApp</a>
          <a href={SENSA.phoneHref} className="btn-ghost type-button-sm mt-3 flex md:hidden">Call Now</a>
        </div>
      </div>
      <div className="site-container pb-8">
        <p className="type-mega outline-text select-none text-center uppercase" aria-hidden="true">SenSa</p>
        <p className="type-caption mt-4 text-center text-cream/50">
          © 2026 SenSa Beauty &amp; Spa · {SENSA.addressLines.join(", ")}
        </p>
      </div>
    </footer>
  );
}
