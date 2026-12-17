import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import { whatsappLink } from "@/lib/sensa-services";

export default function HomeOffer() {
  return (
    <section className="bg-forest py-20 text-porcelain lg:py-28">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-t-[8rem] rounded-b-3xl">
            <Image src="/images/sensa-massage.webp" alt="Relaxing back massage with warm towels at SenSa" fill
              sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal>
          <p className="type-eyebrow text-gold-light">Included with every massage</p>
          <h2 className="type-h1 mt-5">
            20 minutes of red light,{" "}
            <span className="type-italic text-gold-light">on us.</span>
          </h2>
          <p className="type-lead mt-5 max-w-xl text-porcelain/80">
            Every massage session includes a complimentary 20-minute red light
            therapy session. It soothes and calms the skin, boosts collagen
            production and supports deep healing — gentle and non-invasive.
          </p>
          <ul className="mt-8 space-y-3">
            {["Relaxing massage from $45", "Complimentary 20-minute red light included", "Single 30-minute red light session $45"].map((line) => (
              <li key={line} className="type-body flex items-start gap-3 text-porcelain/90">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <a href={whatsappLink("Hello SenSa Beauty & Spa, I would like to book a massage with complimentary red light therapy.")}
            target="_blank" rel="noreferrer" className="btn-gold type-button mt-9">Book a Massage</a>
        </Reveal>
      </div>
    </section>
  );
}
