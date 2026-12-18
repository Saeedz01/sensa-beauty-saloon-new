import PageHero from "@/components/ui/page-hero";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

export default function ServicesHero() {
  return (
    <PageHero
      eyebrow="SenSa Beauty & Spa · Ozone Park, NY"
      title={
        <>
          Our Services,{" "}
          <span className="type-italic text-gold-light">honestly priced.</span>
        </>
      }
      line="Every treatment we offer, with the exact price — threading, waxing, facials, massage, lashes, permanent make up and red light therapy."
      image="/images/services/facial-mask.webp"
      imageAlt="Relaxing facial treatment at SenSa Beauty and Spa"
    >
      <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-gold type-button-sm">
        Book on WhatsApp
      </a>
      <a href={SENSA.phoneHref} className="btn-ghost type-button-sm">
        Call {SENSA.phoneDisplay}
      </a>
    </PageHero>
  );
}
