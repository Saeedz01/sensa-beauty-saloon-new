import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/sensa-content";

export default function HomeGallery() {
  return (
    <section id="gallery" className="bg-cream py-20 text-ink lg:py-28">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="type-eyebrow text-brand">Gallery</p>
          <h2 className="type-h1 mt-4">Inside <span className="type-italic text-brand">SenSa.</span></h2>
          <p className="type-lead mt-5 text-muted">Facials, brows, lashes and massage — the treatments behind the menu.</p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {GALLERY_IMAGES.map((img, i) => (
            <figure key={`${img.src}-${i}`} className={`group relative overflow-hidden rounded-[1.25rem] bg-sand ${i === 0 || i === 5 ? "col-span-2 aspect-[16/10] lg:aspect-auto lg:row-span-2 lg:h-full lg:min-h-[26rem]" : "aspect-[4/5]"}`}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: img.position }} />
              <figcaption className="type-overline absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/65 to-transparent px-4 pb-3.5 pt-10 text-cream">
                {img.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
