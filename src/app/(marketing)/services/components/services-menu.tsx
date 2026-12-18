import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import { MENU_CATEGORIES, type MenuService } from "@/lib/sensa-service-menu";
import { whatsappLink } from "@/lib/sensa-services";

function ServiceCard({ service }: { service: MenuService }) {
  const bookLink = whatsappLink(
    `Hello SenSa Beauty & Spa, I would like to book ${service.name} (${service.price}).`,
  );
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sand">
      <div className="img-zoom relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover"
          style={{ objectPosition: service.imagePosition ?? "50% 50%" }}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="type-h5 text-ink">{service.name}</h3>
        <p className="type-price mt-2 text-brand">{service.price}</p>
        <p className="type-body-sm mt-2 text-muted">{service.description}</p>
        <div className="mt-auto pt-5">
          <a
            href={bookLink}
            target="_blank"
            rel="noreferrer"
            className="type-button-sm inline-flex min-h-11 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark w-full !px-4 !py-3"
            aria-label={`Book ${service.name} on WhatsApp`}
          >
            Book
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ServicesMenu() {
  return (
    <div className="bg-cream">
      {MENU_CATEGORIES.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-36 ${index > 0 ? "border-t border-line" : ""}`}
          aria-labelledby={`${category.id}-heading`}
        >
          <div className="site-container py-14 lg:py-20">
            <Reveal>
              <p className="type-eyebrow text-brand">
                {String(index + 1).padStart(2, "0")} · {category.services.length}{" "}
                {category.services.length === 1 ? "treatment" : "treatments"}
              </p>
              <h2 id={`${category.id}-heading`} className="type-h2 mt-3 text-ink">
                {category.name}
              </h2>
              <p className="type-lead mt-3 max-w-2xl text-muted">{category.tagline}</p>
              {category.note && (
                <p className="type-body-sm mt-5 inline-block rounded-full bg-sand px-5 py-2.5 text-brand">
                  {category.note}
                </p>
              )}
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {category.services.map((service) => (
                <Reveal key={service.name} className="h-full">
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
