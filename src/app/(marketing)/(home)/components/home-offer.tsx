import Image from "next/image";
import { whatsappLink } from "@/lib/sensa-services";

export default function HomeOffer() {
  return (
    <section className="bg-cream px-4 py-6 text-ink sm:px-6">
      <div className="relative mx-auto grid max-w-[1328px] items-center gap-10 overflow-hidden rounded-[3rem] bg-brand px-7 py-14 text-cream sm:px-12 lg:grid-cols-12 lg:py-20">
        <svg className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 opacity-25" viewBox="0 0 200 200" aria-hidden="true">
          {[0, 30, 60, 90, 120, 150].map((r) => (
            <line key={r} x1="100" y1="100" x2="100" y2="6" stroke="#e3c878" strokeWidth="2" transform={`rotate(${r} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="34" fill="none" stroke="#e3c878" strokeWidth="2" />
        </svg>
        <div className="relative lg:col-span-7">
          <p className="type-eyebrow text-gold-light">Complimentary with every massage</p>
          <h2 className="type-h1 mt-4">20 minutes of red light, <span className="type-italic text-gold-light">on us.</span></h2>
          <p className="type-lead mt-5 max-w-xl text-cream/85">
            Every massage session includes a complimentary 20-minute red light
            therapy session — it soothes and calms the skin, boosts collagen
            and supports deep healing. A single 30-minute session on its own is $45.
          </p>
          <a href={whatsappLink("Hello SenSa Beauty & Spa, I would like to book a massage with complimentary red light therapy.")} target="_blank" rel="noreferrer" className="btn-gold type-button mt-8">Book a Massage</a>
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:col-span-5">
          <div className="arch relative aspect-[4/5] overflow-hidden border-4 border-gold-light/60">
            <Image src="/images/sensa-massage.webp" alt="Relaxing back massage with warm towels at SenSa" fill sizes="(min-width:1024px) 32vw, 85vw" className="object-cover" />
          </div>
          <p className="type-script-md absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-gold-light">warmth included</p>
        </div>
      </div>
    </section>
  );
}
