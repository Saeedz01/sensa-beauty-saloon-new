"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICE_CATEGORIES, whatsappLink } from "@/lib/sensa-services";

const TONES = ["bg-coal text-cream", "bg-brand text-cream", "bg-sand text-ink", "bg-ink text-cream", "bg-brand-dark text-cream", "bg-tan text-ink"];

export default function HomeServices() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, i, cards) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.92, opacity: 0.55, ease: "none", transformOrigin: "center top",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top+=120", scrub: true },
          });
        });
        gsap.fromTo(".services-head", { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="services" className="bg-ink py-24 lg:py-32">
      <div className="site-container">
        <div className="services-head flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="type-eyebrow text-gold">Services</p>
            <h2 className="type-h1 mt-4 text-cream">One ritual,<br /><span className="type-italic text-gold-light">six ways to glow.</span></h2>
          </div>
          <p className="type-lead max-w-sm text-cream/70">Keep scrolling — each treatment stacks over the last. Tap any card to book it on WhatsApp.</p>
        </div>
        <div className="mt-14">
          {SERVICE_CATEGORIES.map((s, i) => (
            <article key={s.id} className={`service-card sticky overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 ${TONES[i]}`} style={{ top: `${88 + i * 14}px`, marginBottom: "2rem" }}>
              <div className="grid md:grid-cols-2">
                <div className="flex flex-col justify-between gap-8 p-8 lg:p-14">
                  <div className="flex items-center justify-between">
                    <span className="type-overline opacity-70">{s.pill}</span>
                    <span className="type-h3 opacity-40">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="type-h2">{s.name}</h3>
                    <p className="type-body-lg mt-4 max-w-md opacity-80">{s.description}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <p className="type-body-sm uppercase tracking-widest opacity-70">From <span className="type-price normal-case tracking-normal">{s.fromPrice}</span></p>
                      <a href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book: ${s.name}.`)} target="_blank" rel="noreferrer" className="btn-gold type-button-sm">Book This</a>
                    </div>
                  </div>
                </div>
                <div className="relative min-h-64 md:min-h-[26rem]">
                  <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" style={{ objectPosition: s.imagePosition ?? "50% 50%" }} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
