"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BOOK_LINK, SENSA } from "@/lib/sensa-services";

const MARQUEE = ["Threading", "Facials", "Massage", "Eyelashes", "Microblading", "Red Light Therapy", "Packages"];

export default function HomeHero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".hero-line span", { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out", delay: 0.15 });
        gsap.fromTo(".hero-fade", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.55 });
        gsap.to(".hero-img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-word", { xPercent: -6, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-petal", { y: -90, rotation: 50, ease: "none", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="home" className="relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute -left-40 top-24 h-[34rem] w-[34rem] rounded-full bg-brand/35 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[130px]" aria-hidden="true" />
      {["left-[8%] top-[22%]", "left-[46%] top-[16%]", "right-[10%] top-[30%]"].map((pos, i) => (
        <svg key={pos} className={`hero-petal petal-float pointer-events-none absolute ${pos} z-10 opacity-80`} style={{ animationDelay: `${i * 1.4}s` }} width="34" height="44" viewBox="0 0 34 44" aria-hidden="true">
          <path d="M17 2C26 12 30 22 17 42 4 22 8 12 17 2Z" fill={i === 1 ? "#c9a227" : "#c1272d"} opacity="0.85" />
        </svg>
      ))}
      <div className="site-container relative grid min-h-screen items-center gap-10 pb-28 pt-32 lg:grid-cols-12 lg:pt-36">
        <div className="relative z-20 lg:col-span-7">
          <p className="hero-fade type-eyebrow text-gold">Ozone Park · New York · Licensed Aesthetician</p>
          <h1 className="mt-5 text-cream">
            <span className="hero-line block overflow-hidden"><span className="type-script block text-gold-light">Where Beauty</span></span>
            <span className="hero-line block overflow-hidden"><span className="type-display block uppercase">Meets</span></span>
            <span className="hero-line block overflow-hidden"><span className="type-display block uppercase text-brand-bright">Confidence</span></span>
          </h1>
          <p className="hero-fade type-lead mt-6 max-w-xl text-cream/80">
            Scroll and watch the SenSa ritual assemble itself — petals,
            golden oil, cream and thread — then book your own appointment
            on WhatsApp in one tap.
          </p>
          <div className="hero-fade mt-9 flex flex-wrap gap-4">
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-gold type-button">Book on WhatsApp</a>
            <a href="#services" className="btn-ghost type-button">Explore Services</a>
          </div>
          <p className="hero-fade type-body-sm mt-7 text-cream/65">
            {SENSA.addressLines.join(", ")} · <a className="text-gold-light" href={SENSA.phoneHref}>{SENSA.phoneDisplay}</a>
          </p>
        </div>
        <div className="relative lg:col-span-5">
          <p className="hero-word type-mega outline-text pointer-events-none absolute -left-24 top-6 z-0 hidden select-none uppercase lg:block" aria-hidden="true">SenSa</p>
          <div className="relative z-10 mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-gold/50 shadow-2xl shadow-black/60">
            <Image src="/images/sensa-hero.webp" alt="Relaxing beauty treatment at SenSa Beauty and Spa" fill priority sizes="(max-width:1024px) 90vw, 40vw" className="hero-img scale-110 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" aria-hidden="true" />
            <p className="type-script-sm absolute bottom-5 left-0 right-0 text-center text-cream">the ritual begins</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-gold/30 bg-brand py-3" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 pr-10">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="type-nav flex items-center gap-10 whitespace-nowrap text-cream">{m}<span className="text-gold-light">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
