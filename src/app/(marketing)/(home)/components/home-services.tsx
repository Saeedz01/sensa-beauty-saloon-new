import Image from "next/image";
import { SERVICE_CATEGORIES, whatsappLink } from "@/lib/sensa-services";

export default function HomeServices() {
  return (
    <section id="services" className="bg-cream py-20 text-ink lg:py-28">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="type-eyebrow text-brand">Treatments</p>
          <h2 className="type-h1 mt-4">Care for skin, brows, lashes <span className="type-italic text-brand">&amp; body.</span></h2>
          <p className="type-lead mt-5 text-muted">
            Six treatment families, one licensed aesthetician. Choose yours,
            see the honest from-price, and book in one tap.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICE_CATEGORIES.map((s) => (
            <article key={s.id} className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-brown/15">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: s.imagePosition ?? "50% 50%" }} />
                <span className="type-overline absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1.5 text-brand">{s.pill}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="type-h3">{s.name}</h3>
                <p className="type-body mt-2.5 flex-1 text-muted">{s.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                  <p className="type-body-sm text-muted">From <span className="type-price text-brand">{s.fromPrice}</span></p>
                  <a href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book ${s.name}.`)} target="_blank" rel="noreferrer"
                    className="type-nav text-brand underline-offset-4 hover:underline">Book →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
