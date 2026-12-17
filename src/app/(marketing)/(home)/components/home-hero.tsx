import Image from "next/image";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const TRUST = [
  { title: "Licensed Aesthetician", text: "Every treatment by a licensed professional" },
  { title: "Threading from $5", text: "Eyebrow threading $7, facials from $20" },
  { title: "Free Red Light", text: "20 minutes included with every massage" },
  { title: "Ozone Park, NY", text: "106-06 Liberty Ave — easy to reach" },
];

export default function HomeHero() {
  return (
    <section id="home" className="bg-cream text-ink">
      <div className="grid lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-2">
        <div className="order-2 flex items-center lg:order-1">
          <div className="site-container py-14 lg:py-20 lg:pr-16 xl:pr-24">
            <p className="type-eyebrow flex items-center gap-3 text-brand">
              <span className="inline-block h-px w-10 bg-gold" aria-hidden="true" />
              Beauty &amp; Spa · Ozone Park, NY
            </p>
            <h1 className="type-display mt-6 max-w-xl">
              Where beauty meets <span className="type-italic text-brand">confidence.</span>
            </h1>
            <p className="type-lead mt-6 max-w-lg text-muted">
              Threading, facials, eyelash extensions, massage and permanent
              make up — calm, careful treatments by a licensed aesthetician,
              at honest prices.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button">Book on WhatsApp</a>
              <a href="#services" className="btn-outline type-button">View Treatments</a>
            </div>
            <p className="type-body-sm mt-8 text-muted">
              Call or message{" "}
              <a href={SENSA.phoneHref} className="type-strong text-brand underline underline-offset-4">{SENSA.phoneDisplay}</a>
              {" "}— no third-party booking site, you speak with the salon directly.
            </p>
          </div>
        </div>
        <div className="relative order-1 min-h-[52svh] lg:order-2 lg:min-h-full">
          <Image
            src="/images/sensa-hero.webp"
            alt="Relaxing beauty treatment at SenSa Beauty and Spa"
            fill priority sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover" style={{ objectPosition: "50% 28%" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent lg:bg-gradient-to-r lg:from-cream/30 lg:via-transparent lg:to-transparent" aria-hidden="true" />
        </div>
      </div>
      <div className="border-y border-line bg-sand/60">
        <dl className="site-container grid grid-cols-2 lg:grid-cols-4">
          {TRUST.map((t, i) => (
            <div key={t.title} className={`px-2 py-6 sm:px-6 ${i > 0 ? "border-l border-line" : ""} ${i === 2 ? "max-lg:border-l-0 max-lg:border-t max-lg:border-line" : ""} ${i === 3 ? "max-lg:border-t max-lg:border-line" : ""}`}>
              <dt className="type-h5 text-brand">{t.title}</dt>
              <dd className="type-body-sm mt-1 text-muted">{t.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
