import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import { whatsappLink } from "@/lib/sensa-services";

const PATHWAYS = [
  {
    name: "Brows & Lashes",
    line: "Threading, tinting and eyelash extensions, shaped to your face.",
    from: "from $5",
    image: "/images/sensa-brows.webp",
    alt: "Shaped eyebrow and eyelashes close up",
    position: "50% 50%",
    message: "Hello SenSa Beauty & Spa, I would like to book brows or lashes.",
  },
  {
    name: "Skin & Glow",
    line: "Facials from glow polish to HydraFacial, for radiant, calm skin.",
    from: "from $20",
    image: "/images/sensa-hero.webp",
    alt: "Woman relaxing during a facial treatment",
    position: "50% 28%",
    message: "Hello SenSa Beauty & Spa, I would like to book a facial.",
  },
  {
    name: "Body & Red Light",
    line: "Massage with complimentary 20-minute red light therapy included.",
    from: "from $45",
    image: "/images/sensa-massage.webp",
    alt: "Relaxing back massage with warm towels",
    position: "50% 50%",
    message: "Hello SenSa Beauty & Spa, I would like to book a massage.",
  },
];

export default function HomeSignature() {
  return (
    <section className="bg-porcelain py-20 lg:py-28" aria-label="Signature treatments">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="type-eyebrow text-forest">Signature Treatments</p>
              <h2 className="type-h1 mt-4 text-ink">
                Begin with <span className="type-italic text-forest">one ritual.</span>
              </h2>
            </div>
            <p className="type-lead max-w-md text-stone">
              Three ways in. Every treatment is done by a licensed
              aesthetician — choose yours, then book on WhatsApp.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {PATHWAYS.map((p, i) => (
            <Reveal key={p.name}>
              <article className="group">
                <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-t-[7rem] rounded-b-2xl">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: p.position }}
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-6">
                  <h3 className="type-h3 text-ink">
                    <span className="type-caption mr-3 align-middle tracking-[0.2em] text-sage">
                      0{i + 1}
                    </span>
                    {p.name}
                  </h3>
                  <span className="type-price whitespace-nowrap text-forest">{p.from}</span>
                </div>
                <p className="type-body mt-3 max-w-sm text-stone">{p.line}</p>
                <a
                  href={whatsappLink(p.message)}
                  target="_blank"
                  rel="noreferrer"
                  className="type-button-sm mt-5 inline-flex min-h-11 items-center gap-2 uppercase tracking-[0.14em] text-forest underline decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-forest-deep"
                >
                  Book this treatment <span aria-hidden="true">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
