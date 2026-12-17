"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatsappLink } from "@/lib/sensa-services";

export default function HomeOffer() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".offer-img-wrap", { clipPath: "inset(12% 18% 12% 18% round 999px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "center center", scrub: 0.6 },
        });
        gsap.to(".offer-img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".offer-copy > *", { y: 36, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 65%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative overflow-hidden bg-brand-dark py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/3 top-0 h-96 w-96 rounded-full bg-brand-bright/40 blur-[120px]" aria-hidden="true" />
      <div className="site-container relative grid items-center gap-12 lg:grid-cols-2">
        <div className="offer-img-wrap relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src="/images/sensa-massage.webp" alt="Relaxing back massage with warm towels at SenSa" fill sizes="(max-width:1024px) 100vw, 50vw" className="offer-img scale-110 object-cover" />
        </div>
        <div className="offer-copy">
          <p className="type-eyebrow text-gold-light">Complimentary With Every Massage</p>
          <h2 className="type-h1 mt-4 text-cream">20 minutes of red light therapy, <span className="type-italic text-gold-light">on us.</span></h2>
          <p className="type-lead mt-5 max-w-lg text-cream/85">
            Every massage session includes a complimentary 20-minute red
            light therapy session — it soothes and calms the skin, boosts
            collagen and supports deep healing. A single 30-minute session
            on its own is $45.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={whatsappLink("Hello SenSa Beauty & Spa, I would like to book a massage with complimentary red light therapy.")} target="_blank" rel="noreferrer" className="btn-gold type-button">Book a Massage</a>
            <a href="#prices" className="btn-ghost type-button">See Massage Prices</a>
          </div>
        </div>
      </div>
    </section>
  );
}
