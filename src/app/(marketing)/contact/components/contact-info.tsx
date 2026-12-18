import Reveal from "@/components/motion/reveal";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const CARDS = [
  {
    title: "Visit Us",
    lines: SENSA.addressLines,
    action: "Get Directions",
    href: SENSA.mapLink,
    external: true,
  },
  {
    title: "Call Us",
    lines: [SENSA.phoneDisplay, "Tap to call the salon"],
    action: "Call Now",
    href: SENSA.phoneHref,
    external: false,
  },
  {
    title: "WhatsApp",
    lines: [SENSA.phoneDisplay, "Message us to book"],
    action: "Message Us",
    href: BOOK_LINK,
    external: true,
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-cream" aria-label="Contact details">
      <div className="site-container py-14 lg:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {CARDS.map((card) => (
            <Reveal key={card.title} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-line bg-sand p-7 text-center">
                <h2 className="type-h4 text-ink">{card.title}</h2>
                {card.lines.map((line) => (
                  <p key={line} className="type-body mt-2 text-muted">
                    {line}
                  </p>
                ))}
                <div className="mt-auto pt-6">
                  <a
                    href={card.href}
                    {...(card.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="type-button-sm inline-flex min-h-11 items-center justify-center rounded-full border border-brand text-brand transition-colors hover:bg-brand hover:text-white w-full !px-4 !py-3"
                  >
                    {card.action}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-line">
            <iframe
              title="Map to SenSa Beauty & Spa, 106-06 Liberty Ave, Ozone Park, NY 11417"
              src={SENSA.mapEmbed}
              className="block h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
