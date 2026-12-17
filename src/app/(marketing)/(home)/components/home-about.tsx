import Image from "next/image";
import { TOP_SERVICES } from "@/lib/sensa-content";

export default function HomeAbout() {
  return (
    <section id="about" className="overflow-hidden bg-cream py-24 text-ink lg:py-32">
      <div className="site-container grid items-center gap-16 lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6">
          <div className="arch relative aspect-[4/5] overflow-hidden bg-sand">
            <Image src="/images/sensa-facial.webp" alt="Facial treatment at SenSa Beauty and Spa" fill sizes="(min-width:1024px) 42vw, 90vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-10 -right-2 h-44 w-44 overflow-hidden rounded-full border-8 border-cream shadow-xl shadow-brown/25 sm:-right-8 sm:h-56 sm:w-56">
            <Image src="/images/sensa-brows.webp" alt="Shaped eyebrow and eyelashes close up" fill sizes="224px" className="object-cover" />
          </div>
          <p className="type-script-md absolute -left-2 top-6 -rotate-6 text-brand sm:-left-8">est. Ozone Park</p>
        </div>
        <div className="lg:col-span-6 lg:pl-6">
          <p className="type-eyebrow text-brand">About SenSa</p>
          <h2 className="type-h1 mt-4">A calm corner of Queens, <span className="type-italic text-brand">made for your glow.</span></h2>
          <p className="type-lead mt-6 text-muted">
            SenSa Beauty &amp; Spa is at 106-06 Liberty Ave, Ozone Park, NY 11417.
            From precise threading and gentle waxing to facials, massage,
            eyelash extensions and permanent make up, every treatment is done
            by a licensed aesthetician with quality products and a gentle technique.
          </p>
          <blockquote className="type-quote mt-8 border-l-4 border-gold pl-6 text-ink">
            “Where Beauty Meets Confidence.”
          </blockquote>
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {TOP_SERVICES.map((s) => (
              <li key={s} className="type-label rounded-full border border-brown/40 bg-sand/70 px-4 py-2 text-ink/80">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
