import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/sensa-content";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...GALLERY_IMAGES].reverse() : GALLERY_IMAGES;
  return (
    <div className="overflow-hidden" aria-hidden={reverse}>
      <div className={`flex w-max gap-5 pr-5 ${reverse ? "marquee-track-rev" : "marquee-track"}`}>
        {[...items, ...items].map((img, i) => (
          <div key={i} className="relative h-56 w-72 shrink-0 overflow-hidden rounded-[1.5rem] md:h-72 md:w-96">
            <Image src={img.src} alt={reverse ? "" : img.alt} fill sizes="384px" className="object-cover" style={{ objectPosition: img.position }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeGallery() {
  return (
    <section id="gallery" className="overflow-hidden bg-ink py-24 lg:py-28">
      <div className="site-container mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="type-eyebrow text-gold">Gallery</p>
          <h2 className="type-h1 mt-4 text-cream">Inside the <span className="type-italic text-gold-light">ritual.</span></h2>
        </div>
        <p className="type-body-lg max-w-sm text-cream/70">Facials, brows, lashes and massage — the treatments behind the glow.</p>
      </div>
      <div className="space-y-5">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
