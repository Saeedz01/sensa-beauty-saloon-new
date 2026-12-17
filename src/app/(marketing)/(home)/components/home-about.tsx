import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import { TOP_SERVICES } from "@/lib/sensa-content";

export default function HomeAbout() {
  return (
    <section id="about" className="bg-mist py-20 lg:py-28">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <p className="type-eyebrow text-forest">About SenSa</p>
          <h2 className="type-h1 mt-5 text-ink">
            A calm corner of Queens,{" "}
            <span className="type-italic text-forest">made for your glow.</span>
          </h2>
          <p className="type-lead mt-5 text-stone">
            SenSa Beauty &amp; Spa is at 106-06 Liberty Ave, Ozone Park, NY 11417.
            From precise threading and gentle waxing to facials, massage,
            eyelash extensions and permanent make up, every treatment is done
            by a licensed aesthetician with quality products and a gentle
            technique.
          </p>
          <blockquote className="type-quote mt-8 border-l-2 border-gold pl-6 text-ink">
            “Where Beauty Meets Confidence.”
          </blockquote>
          <ul className="mt-9 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {TOP_SERVICES.map((s) => (
              <li key={s} className="type-body flex items-center gap-3 border-b border-forest/15 py-2.5 text-ink/85">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0 text-forest">
                  <path d="M2 7.5 5.5 11 12 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-t-[8rem] rounded-b-3xl lg:aspect-[4/5]">
            <Image src="/images/sensa-hero.webp" alt="Woman relaxing during a beauty treatment at SenSa" fill
              sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" style={{ objectPosition: "50% 28%" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
