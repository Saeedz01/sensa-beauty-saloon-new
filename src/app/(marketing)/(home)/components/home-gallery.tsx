import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/sensa-content";

const ROT = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "rotate-1", "-rotate-2", "rotate-2", "-rotate-3"];

export default function HomeGallery() {
  return (
    <section id="gallery" className="bg-sand py-24 text-ink lg:py-32">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="type-eyebrow text-brand">From the vanity table</p>
            <h2 className="type-h1 mt-4">Pinned up <span className="type-italic text-brand">at SenSa.</span></h2>
          </div>
          <p className="type-script-md text-brown">facials · brows · lashes · massage</p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4 lg:gap-8">
          {GALLERY_IMAGES.map((img, i) => (
            <figure key={`${img.src}-${i}`} className={`${ROT[i]} bg-white p-2.5 pb-4 shadow-lg shadow-brown/20 transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] ${i % 2 ? "md:translate-y-8" : ""}`}>
              <span className="mx-auto -mt-5 block h-5 w-20 rotate-[-3deg] bg-gold-light/70" aria-hidden="true" />
              <div className="relative mt-1 aspect-[4/5] overflow-hidden bg-sand">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 22vw, 45vw" className="object-cover" style={{ objectPosition: img.position }} />
              </div>
              <figcaption className="type-caption mt-3 text-center text-muted">{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
