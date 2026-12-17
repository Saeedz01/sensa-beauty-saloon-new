import Image from "next/image";
import { TOP_SERVICES } from "@/lib/sensa-content";
import { SENSA } from "@/lib/sensa-services";

export default function HomeAbout() {
  return (
    <section id="about" className="bg-cream py-24 text-ink lg:py-32">
      <div className="site-container grid items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-b-[2rem] rounded-t-[999px] border border-tan">
            <Image src="/images/sensa-facial.webp" alt="Facial treatment at SenSa Beauty and Spa" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-ink px-6 py-5 text-cream shadow-2xl">
            <p className="type-script-sm text-gold-light">Licensed</p>
            <p className="type-overline mt-1 text-cream/80">Aesthetician</p>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pl-6">
          <p className="type-eyebrow text-brand">About SenSa</p>
          <h2 className="type-h1 mt-4">A calm corner of <span className="type-italic text-brand">Ozone Park,</span> made for your glow.</h2>
          <p className="type-lead mt-6 max-w-2xl text-muted">
            SenSa Beauty &amp; Spa is at {SENSA.addressLines.join(", ")}.
            From precise threading and gentle waxing to facials, massage,
            eyelash extensions and permanent make up, every treatment is
            done by a licensed aesthetician with quality products and a
            gentle technique.
          </p>
          <div className="mt-9 flex flex-wrap gap-2.5">
            {TOP_SERVICES.map((s) => (
              <span key={s} className="type-button-sm rounded-full border border-tan bg-sand px-4 py-2 text-brown">{s}</span>
            ))}
          </div>
          <blockquote className="type-quote mt-10 border-l-2 border-gold pl-6 text-brand">
            “{SENSA.tagline}.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
