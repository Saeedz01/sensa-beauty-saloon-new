import Image from "next/image";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

export default function HomeHero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream pt-32 text-ink lg:pt-40">
      <div className="pointer-events-none absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full bg-sand" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-40 h-72 w-72 rounded-full border border-gold/40" aria-hidden="true" />
      <div className="site-container relative grid items-center gap-14 pb-16 lg:grid-cols-12 lg:pb-24">
        <p className="vertical-label type-eyebrow absolute left-1 top-2 hidden text-brown xl:block">
          Ozone Park · New York
        </p>
        <div className="relative z-10 lg:col-span-7 xl:pl-10">
          <p className="type-script-md text-brand">SenSa Beauty &amp; Spa</p>
          <h1 className="type-hero mt-2">
            Beauty,
            <br />
            shaped <span className="type-italic text-brand">by hand.</span>
          </h1>
          <p className="type-lead mt-7 max-w-xl text-muted">
            {SENSA.tagline}. Threading, facials, lashes, massage and permanent
            make up by a licensed aesthetician — scroll and watch the salon
            work, then book on WhatsApp in one tap.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button">Book on WhatsApp</a>
            <a href="#prices" className="btn-outline type-button">See the Menu</a>
          </div>
          <div className="mt-10 inline-flex rotate-[-2deg] items-center gap-4 border border-dashed border-brown/60 bg-white/70 px-5 py-3 shadow-sm">
            <span className="type-eyebrow text-brand">At the counter</span>
            <span className="type-body-sm text-ink/80">Eyebrow Threading <strong className="type-price text-brand">$7</strong> · Facials from <strong className="type-price text-brand">$20</strong></span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="arch-frame relative aspect-[3/4] overflow-hidden bg-sand">
            <Image src="/images/sensa-hero.webp" alt="Relaxing beauty treatment at SenSa Beauty and Spa" fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" style={{ objectPosition: "50% 30%" }} />
          </div>
          <figure className="absolute -bottom-8 -left-4 w-36 rotate-[-7deg] bg-white p-2 pb-7 shadow-xl shadow-brown/25 sm:-left-12 sm:w-44">
            <div className="relative aspect-square overflow-hidden">
              <Image src="/images/sensa-facial.webp" alt="Facial treatment at SenSa" fill sizes="176px" className="object-cover" />
            </div>
            <figcaption className="type-caption mt-2 text-center text-muted">the facial glow</figcaption>
          </figure>
          <div className="absolute -right-3 top-8 flex h-28 w-28 rotate-12 items-center justify-center rounded-full bg-brand text-center shadow-lg shadow-brand/30 sm:-right-8">
            <p className="type-overline px-3 leading-relaxed text-cream">Licensed<br />Aesthetician</p>
          </div>
        </div>
      </div>
      <div className="relative border-y border-ink/15 bg-sand/70">
        <div className="site-container flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
          {["Threading", "Facials", "Eyelashes", "Massage", "Microblading", "Red Light"].map((s) => (
            <span key={s} className="type-nav text-ink/70">{s}</span>
          ))}
          <span className="type-nav text-brand">{SENSA.phoneDisplay}</span>
        </div>
      </div>
    </section>
  );
}
