import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import { SERVICE_CATEGORIES, whatsappLink } from "@/lib/sensa-services";

export default function HomeServices() {
  return (
    <section id="services" className="border-t border-hairline bg-paper py-20 lg:py-28">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="type-eyebrow text-forest">Treatments</p>
              <h2 className="type-h1 mt-4 text-ink">
                Treatments, <span className="type-italic text-forest">honestly priced.</span>
              </h2>
              <p className="type-lead mt-5 max-w-sm text-stone">
                Six treatment families, honest from-prices, one licensed
                aesthetician. Tap any treatment to book it on WhatsApp.
              </p>
              <a href="#prices" className="btn-line type-button-sm mt-8">
                See Full Price Menu
              </a>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          {SERVICE_CATEGORIES.map((s, i) => (
            <Reveal key={s.id}>
              <a
                href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book: ${s.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-hairline py-7 first:border-t sm:gap-8"
              >
                <span className="type-caption tracking-[0.2em] text-sage">
                  0{i + 1}
                </span>
                <span className="flex min-w-0 items-center gap-6">
                  <span className="img-zoom relative hidden h-24 w-20 shrink-0 overflow-hidden rounded-t-[2.5rem] rounded-b-xl sm:block">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="80px"
                      className="object-cover"
                      style={{ objectPosition: s.imagePosition ?? "50% 50%" }}
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="type-h3 block text-ink transition-colors group-hover:text-forest">
                      {s.name}
                    </span>
                    <span className="type-body mt-1.5 block max-w-xl text-stone">
                      {s.description}
                    </span>
                  </span>
                </span>
                <span className="text-right">
                  <span className="type-caption block uppercase tracking-[0.16em] text-stone">from</span>
                  <span className="type-price text-forest">{s.fromPrice}</span>
                  <span className="mt-1 block text-forest transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
