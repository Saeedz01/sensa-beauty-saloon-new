import Image from "next/image";
import { SERVICE_CATEGORIES, whatsappLink } from "@/lib/sensa-services";

export default function HomeServices() {
  return (
    <section id="services" className="bg-cream py-24 text-ink lg:py-32">
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="type-eyebrow text-brand">The service index</p>
            <h2 className="type-h1 mt-4">Pick your <span className="type-italic text-brand">chair.</span></h2>
          </div>
          <p className="type-lead text-muted lg:col-span-4">Six ways to glow, listed like the salon board. Tap a line to book it on WhatsApp.</p>
        </div>
        <div className="mt-14 border-t-2 border-ink">
          {SERVICE_CATEGORIES.map((s, i) => (
            <a key={s.id} href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book ${s.name}.`)} target="_blank" rel="noreferrer"
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/20 py-6 transition-colors hover:bg-sand/70 sm:gap-8 sm:py-8">
              <span className="type-h2 w-14 text-brand/30 transition-colors group-hover:text-brand sm:w-20">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex items-center gap-5">
                <span className="arch relative hidden h-24 w-20 shrink-0 overflow-hidden bg-sand min-[480px]:block lg:hidden">
                  <Image src={s.image} alt={s.imageAlt} fill sizes="80px" className="object-cover" style={{ objectPosition: s.imagePosition ?? "50% 50%" }} />
                </span>
                <span>
                  <span className="type-h2 block leading-tight transition-transform duration-300 group-hover:translate-x-2">{s.name}</span>
                  <span className="type-body mt-1 block max-w-xl text-muted">{s.description}</span>
                  <span className="type-overline mt-2 block text-brown">{s.pill}</span>
                </span>
              </span>
              <span className="text-right">
                <span className="type-overline block text-brown">from</span>
                <span className="type-h2 text-brand">{s.fromPrice}</span>
                <span className="type-nav mt-1 block text-ink/60 group-hover:text-brand">Book →</span>
              </span>
              <span className="arch pointer-events-none absolute right-56 top-1/2 z-10 hidden h-64 w-48 -translate-y-1/2 rotate-6 overflow-hidden opacity-0 shadow-2xl shadow-brown/30 transition-all duration-300 group-hover:rotate-3 group-hover:opacity-100 lg:block" aria-hidden="true">
                <Image src={s.image} alt="" fill sizes="192px" className="object-cover" style={{ objectPosition: s.imagePosition ?? "50% 50%" }} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
