import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const PROOF = [
  "Licensed Aesthetician",
  "Threading from $5",
  "Free red light with every massage",
  "106-06 Liberty Ave, Ozone Park",
];

export default function HomeHero() {
  return (
    <section id="home" className="bg-porcelain">
      <div className="site-container pt-14 text-center sm:pt-16 lg:pt-20">
        <Reveal>
          <p className="type-eyebrow text-forest">
            SenSa Beauty &amp; Spa · Ozone Park, New York
          </p>
          <h1 className="type-hero mx-auto mt-7 max-w-5xl text-ink">
            Where beauty meets{" "}
            <span className="type-italic text-forest">confidence.</span>
          </h1>
          <p className="type-lead mx-auto mt-7 max-w-2xl text-stone">
            Threading, facials, eyelash extensions, massage and permanent
            make up — calm, careful treatments by a licensed aesthetician,
            at honest prices.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-forest type-button">
              Book on WhatsApp
            </a>
            <a href="#services" className="btn-line type-button">
              View Treatments
            </a>
          </div>
          <p className="type-body-sm mt-6 text-stone">
            Call or message{" "}
            <a href={SENSA.phoneHref} className="font-semibold text-forest underline-offset-4 hover:underline">
              {SENSA.phoneDisplay}
            </a>{" "}
            — you speak with the salon directly.
          </p>
        </Reveal>
      </div>

      <div className="site-container mt-12 lg:mt-16">
        <Reveal>
          <figure>
            <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-t-[10rem] rounded-b-3xl sm:aspect-[16/8] lg:aspect-[21/9]">
              <Image
                src="/images/sensa-facial.webp"
                alt="Relaxing facial treatment at SenSa Beauty and Spa"
                fill
                priority
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: "50% 42%" }}
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline py-4">
              <span className="type-caption uppercase tracking-[0.18em] text-stone">
                Facials &amp; Skin Care — from $20
              </span>
              <span className="type-caption uppercase tracking-[0.18em] text-stone">
                Ozone Park · Licensed Aesthetician
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-hairline py-8 text-center lg:grid-cols-4">
          {PROOF.map((item) => (
            <li key={item} className="type-label text-forest">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
