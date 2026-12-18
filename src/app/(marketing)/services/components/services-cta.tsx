import Reveal from "@/components/motion/reveal";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

export default function ServicesCta() {
  return (
    <section className="bg-ink">
      <div className="site-container py-16 text-center lg:py-20">
        <Reveal>
          <p className="type-eyebrow text-gold-light">Where Beauty Meets Confidence</p>
          <h2 className="type-h2 mx-auto mt-4 max-w-2xl text-cream">
            Not sure which treatment is{" "}
            <span className="type-italic text-gold-light">right for you?</span>
          </h2>
          <p className="type-lead mx-auto mt-4 max-w-xl text-cream/85">
            Call or message us and our licensed aesthetician will help you
            choose. We confirm every appointment with you directly.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-gold type-button-sm">
              Message on WhatsApp
            </a>
            <a href={SENSA.phoneHref} className="btn-ghost type-button-sm">
              Call {SENSA.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
