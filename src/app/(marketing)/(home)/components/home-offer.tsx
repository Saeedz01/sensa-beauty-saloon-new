import Image from "next/image";
import { whatsappLink } from "@/lib/sensa-services";

export default function HomeOffer() {
  return (
    <section className="bg-cream py-20 text-ink lg:py-28">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand lg:aspect-[5/4]">
          <Image src="/images/sensa-massage.webp" alt="Relaxing back massage with warm towels at SenSa" fill
            sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
        </div>
        <div>
          <p className="type-eyebrow flex items-center gap-3 text-brand">
            <span className="inline-block h-px w-10 bg-gold" aria-hidden="true" />
            Included with every massage
          </p>
          <h2 className="type-h1 mt-5">20 minutes of red light, <span className="type-italic text-brand">on us.</span></h2>
          <p className="type-lead mt-5 max-w-xl text-muted">
            Every massage session includes a complimentary 20-minute red light
            therapy session. It soothes and calms the skin, boosts collagen
            production and supports deep healing — gentle and non-invasive.
          </p>
          <ul className="mt-8 space-y-3">
            {["Relaxing massage from $45", "Complimentary 20-minute red light included", "Single 30-minute red light session $45"].map((line) => (
              <li key={line} className="type-body flex items-start gap-3 text-ink/85">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <a href={whatsappLink("Hello SenSa Beauty & Spa, I would like to book a massage with complimentary red light therapy.")}
            target="_blank" rel="noreferrer" className="btn-red type-button mt-9">Book a Massage</a>
        </div>
      </div>
    </section>
  );
}
