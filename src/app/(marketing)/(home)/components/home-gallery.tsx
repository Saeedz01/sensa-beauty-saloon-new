import Image from "next/image";
import Reveal from "@/components/motion/reveal";

const PHOTOS = [
  { src: "/images/sensa-facial.webp", alt: "Facial treatment", position: "50% 42%" },
  { src: "/images/sensa-brows.webp", alt: "Brows & lashes", position: "50% 50%" },
  { src: "/images/sensa-massage.webp", alt: "Body massage", position: "50% 50%" },
  { src: "/images/sensa-hero.webp", alt: "Skin & glow", position: "50% 28%" },
];

export default function HomeGallery() {
  return (
    <section id="gallery" className="bg-porcelain py-20 lg:py-28">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="type-eyebrow text-forest">Gallery</p>
              <h2 className="type-h1 mt-4 text-ink">
                Inside <span className="type-italic text-forest">SenSa.</span>
              </h2>
            </div>
            <p className="type-lead max-w-md text-stone">
              Facials, brows, lashes and massage — the treatments behind the menu.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {PHOTOS.map((img) => (
            <Reveal key={img.alt}>
              <figure>
                <div className="img-zoom relative aspect-[3/4] overflow-hidden rounded-t-[5rem] rounded-b-2xl">
                  <Image src={img.src} alt={img.alt} fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover" style={{ objectPosition: img.position }} />
                </div>
                <figcaption className="type-caption mt-3 text-center uppercase tracking-[0.18em] text-stone">
                  {img.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
