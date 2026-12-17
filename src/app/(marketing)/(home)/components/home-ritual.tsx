"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatsappLink } from "@/lib/sensa-services";
import { PARTICLES, TREATMENTS, type Treatment } from "./home-ritual-data";

function bookLink(t: Treatment) {
  return whatsappLink(`Hello SenSa Beauty & Spa, I would like to book: ${t.kicker}.`);
}

function Copy({ t, compact = false }: { t: Treatment; compact?: boolean }) {
  return (
    <div className="relative z-10">
      <p data-copy className="type-script-sm text-gold-light">{t.kicker}</p>
      <h3 data-copy className={`${compact ? "type-h2" : "type-film-copy"} mt-1 text-cream`}>{t.title}</h3>
      <p data-copy className="type-film-benefit mt-3 max-w-xl text-cream/80 lg:mt-4">{t.benefit}</p>
      <ul data-copy className="mt-6 hidden max-w-xl space-y-2.5 lg:block">
        {t.items.map((item) => (
          <li key={item.name} className="flex items-baseline gap-3">
            <span className="type-body text-cream/90">{item.name}</span>
            <span className="flex-1 border-b border-dotted border-gold/40" aria-hidden="true" />
            <span className="type-price text-gold-light">{item.price}</span>
          </li>
        ))}
      </ul>
      <div data-copy className="mt-4 flex flex-wrap items-center gap-4 lg:mt-8 lg:gap-5">
        <p className="text-cream/70">
          <span className="type-eyebrow block text-gold-light/80">From</span>
          <span className="type-h2 text-gold-light">{t.from}</span>
        </p>
        <a href={bookLink(t)} target="_blank" rel="noreferrer" data-cta className="btn-gold type-button-sm !px-6 !py-3 lg:!px-8 lg:!py-4">
          Book on WhatsApp
        </a>
      </div>
    </div>
  );
}

function Photo({ t, film = false }: { t: Treatment; film?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div data-photo className={`film-photo ${film ? "h-[25svh] sm:h-[34svh] lg:h-[64svh]" : "h-80 sm:h-96"}`}>
        <div data-img className="absolute inset-0 will-change-transform">
          <Image src={t.image} alt={t.alt} fill sizes="(min-width:1024px) 36vw, 92vw"
            className="object-cover" style={{ objectPosition: t.position }} />
        </div>
      </div>
      {film && <span data-arch className="film-arch-line" aria-hidden="true" />}
      <span data-chip className="film-chip type-button-sm absolute -left-2 top-10 z-10 -rotate-3 sm:-left-8 lg:top-16">
        {t.chips[0]}
      </span>
      <span data-chip className="film-chip type-button-sm absolute -right-2 bottom-24 z-10 hidden rotate-2 md:inline-flex lg:-right-8">
        {t.chips[1]}
      </span>
      <span data-seal className="film-seal absolute -bottom-5 left-3 z-10 h-20 w-20 origin-bottom-left sm:h-24 sm:w-24 sm:left-6 lg:-left-8 lg:h-[7.25rem] lg:w-[7.25rem]">
        <span className="type-eyebrow">From</span>
        <span className="type-h3">{t.from}</span>
        <span className="type-caption whitespace-nowrap px-2">Ozone Park</span>
      </span>
    </div>
  );
}

function Fallback() {
  return (
    <section id="salon-work" className="film-stage py-24 text-cream lg:py-32">
      <div className="film-grain" aria-hidden="true" />
      <div className="site-container relative z-10">
        <p className="type-eyebrow text-gold-light">Inside the salon</p>
        <h2 className="type-h1 mt-4">Four treatments, <span className="type-italic text-gold-light">one chair.</span></h2>
        <div className="mt-14 grid gap-16 lg:grid-cols-2">
          {TREATMENTS.map((t) => (
            <article key={t.id}>
              <Photo t={t} />
              <div className="mt-12"><Copy t={t} compact /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomeRitual() {
  const root = useRef<HTMLElement>(null);
  const film = useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  useEffect(() => {
    if (!film || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]");
      const rails = gsap.utils.toArray<HTMLElement>("[data-rail-fill]");
      const labels = gsap.utils.toArray<HTMLElement>("[data-rail-label]");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "+=340%",
          pin: true, scrub: 0.55, anticipatePin: 1, invalidateOnRefresh: true,
        },
      });
      tl.to("[data-particle]", { y: -90, x: 24, opacity: 0.25, duration: 7.4, stagger: 0.04 }, 0);
      scenes.forEach((scene, i) => {
        const at = i * 1.85;
        const q = (sel: string) => scene.querySelectorAll(sel);
        if (i > 0) gsap.set(scene, { autoAlpha: 0 });
        gsap.set(q("[data-chip]"), { opacity: 0 });
        gsap.set(q("[data-seal]"), { opacity: 0 });
        // Assemble: copy rises, chips fly in and settle, seal stamps in.
        tl.fromTo(q("[data-copy]"),
          { y: 56, opacity: 0, filter: "blur(8px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.62, stagger: 0.09 }, at);
        tl.fromTo(q("[data-chip]"),
          { opacity: 0, y: 70, x: (n: number) => (n === 0 ? -90 : 90), rotation: (n: number) => (n === 0 ? -16 : 14), scale: 0.75, filter: "blur(10px)" },
          { opacity: 1, y: 0, x: 0, rotation: (n: number) => (n === 0 ? -3 : 2), scale: 1, filter: "blur(0px)", duration: 0.72, stagger: 0.14 }, at + 0.12);
        tl.fromTo(q("[data-seal]"),
          { opacity: 0, scale: 0.4, rotation: -38, y: 50 },
          { opacity: 1, scale: 1, rotation: -7, y: 0, duration: 0.6 }, at + 0.3);
        tl.fromTo(q("[data-arch]"), { opacity: 0, scale: 1.045 },
          { opacity: 1, scale: 1, duration: 0.8 }, at + 0.1);
        tl.fromTo(q("[data-img]"), { scale: 1.24, yPercent: -3 },
          { scale: 1.05, yPercent: 2, duration: 1.85 }, at);
        tl.fromTo(q("[data-word]"), { x: 110, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 }, at);
        tl.fromTo(q("[data-glow]"), { opacity: 0 }, { opacity: 0.6, duration: 0.8 }, at);
        tl.fromTo(rails[i], { scaleX: 0 }, { scaleX: 1, duration: 1.7 }, at);
        tl.fromTo(labels[i], { opacity: 0.4 }, { opacity: 1, duration: 0.4 }, at);
        if (i < scenes.length - 1) {
          const next = scenes[i + 1];
          const tAt = at + 1.85;
          tl.set(next, { autoAlpha: 1 }, tAt - 0.55);
          tl.fromTo(next.querySelector("[data-photo]"),
            { clipPath: "circle(0% at 68% 38%)" },
            { clipPath: "circle(125% at 68% 38%)", duration: 0.62 }, tAt - 0.55);
          tl.to(q("[data-copy], [data-chip], [data-seal]"),
            { y: -64, opacity: 0, filter: "blur(8px)", duration: 0.5, stagger: 0.03 }, tAt - 0.55);
          tl.to(q("[data-word], [data-glow]"), { opacity: 0, duration: 0.5 }, tAt - 0.55);
          tl.set(scene, { autoAlpha: 0 }, tAt + 0.08);
        } else {
          // Final beat: composed frame, CTA breathes once.
          tl.to(q("[data-cta]"), { scale: 1.07, duration: 0.32 }, at + 1.25);
          tl.to(q("[data-cta]"), { scale: 1, duration: 0.32 }, at + 1.57);
          tl.to(q("[data-seal]"), { rotation: 4, duration: 0.6 }, at + 1.25);
        }
      });
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { window.removeEventListener("load", refresh); ctx.revert(); };
  }, [film]);

  if (!film) return <Fallback />;

  return (
    <section id="salon-work" ref={root} className="film-stage h-[100svh] text-cream">
      <div className="film-vignette" aria-hidden="true" />
      {PARTICLES.map((p, i) => (
        <span key={i} data-particle className="film-particle" aria-hidden="true"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, filter: `blur(${p.blur}px)` }} />
      ))}
      <div className="film-grain" aria-hidden="true" />
      <div className="site-container relative z-10 flex h-full flex-col pb-5 pt-[5.25rem] lg:pb-9 lg:pt-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="type-eyebrow text-gold-light">Inside the salon</p>
            <h2 className="type-film-title mt-1.5">Four treatments, <span className="type-italic text-gold-light">one chair.</span></h2>
          </div>
          <p className="type-caption hidden shrink-0 text-cream/60 sm:block">Keep scrolling ↓</p>
        </div>
        <div className="relative min-h-0 flex-1">
          {TREATMENTS.map((t) => (
            <article key={t.id} data-scene className="absolute inset-0">
              <span data-glow className="film-glow" aria-hidden="true"
                style={{ background: `radial-gradient(circle, ${t.glow}, transparent 65%)` }} />
              <span data-word className="film-word type-mega" aria-hidden="true">{t.word}</span>
              <div className="relative z-[2] grid h-full items-center gap-3 pt-3 lg:gap-14 lg:grid-cols-[1.02fr_.98fr] lg:pt-0">
                <div className="order-2 lg:order-1"><Copy t={t} /></div>
                <div className="order-1 lg:order-2"><Photo t={t} film /></div>
              </div>
            </article>
          ))}
        </div>
        <div className="relative z-10 grid max-w-[calc(100%-5.5rem)] grid-cols-4 gap-3 sm:max-w-xl lg:max-w-2xl" aria-hidden="true">
          {TREATMENTS.map((t) => (
            <div key={t.id}>
              <p data-rail-label className="type-caption mb-2 text-cream">
                {t.no} <span className="hidden sm:inline">· {t.word}</span>
              </p>
              <div className="film-rail-track"><div data-rail-fill className="film-rail-fill" /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
