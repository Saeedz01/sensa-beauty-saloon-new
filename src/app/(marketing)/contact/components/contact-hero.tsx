import PageHero from "@/components/ui/page-hero";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

export default function ContactHero() {
  return (
    <PageHero
      eyebrow="SenSa Beauty & Spa · Ozone Park, NY"
      title={
        <>
          Visit us, call us,{" "}
          <span className="type-italic text-gold-light">book with us.</span>
        </>
      }
      line="We are at 106-06 Liberty Ave, Ozone Park. Send a booking request below, or reach us straight away by phone or WhatsApp."
      image="/images/services/spa-package.webp"
      imageAlt="Calm spa setting with towels and orchid at SenSa Beauty and Spa"
    >
      <a href={SENSA.phoneHref} className="btn-gold type-button-sm">
        Call {SENSA.phoneDisplay}
      </a>
      <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-ghost type-button-sm">
        WhatsApp Us
      </a>
    </PageHero>
  );
}
