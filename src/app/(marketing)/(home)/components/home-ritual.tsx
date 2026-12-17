"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATIONS = [
  { id: "threading", no: "01", title: "Threading", text: "Two threads cross and pull — the brow arch is shaped line by line, from $7." },
  { id: "lashes", no: "02", title: "Eyelashes", text: "The eye opens and lashes fan out one by one, cluster to flare mink, from $20." },
  { id: "lip", no: "03", title: "Lip Blush", text: "Colour is brushed into the lip outline — permanent make up by a licensed aesthetician." },
  { id: "redlight", no: "04", title: "Red Light & Massage", text: "Warm red light pours down over stacked stones. Free 20 minutes with every massage." },
];

function StationArt({ id }: { id: string }) {
  const stroke = { fill: "none", strokeLinecap: "round" as const };
  if (id === "threading") return (
    <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Eyebrow threading animation">
      <path className="draw" d="M40 120 Q160 40 285 105" stroke="#14100e" strokeWidth="7" {...stroke} />
      <path className="draw" d="M55 138 Q160 72 270 122" stroke="#8a6a4f" strokeWidth="2.5" {...stroke} />
      <line className="anim-thread-a" x1="30" y1="30" x2="290" y2="165" stroke="#c1272d" strokeWidth="2" />
      <line className="anim-thread-b" x1="30" y1="165" x2="290" y2="30" stroke="#c9a227" strokeWidth="2" />
      <circle cx="160" cy="98" r="5" fill="#8a1420" />
    </svg>
  );
  if (id === "lashes") return (
    <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Eyelash extensions animation">
      <path className="draw" d="M35 115 Q160 35 285 115 Q160 175 35 115 Z" stroke="#14100e" strokeWidth="3.5" {...stroke} />
      <circle className="anim-iris" cx="160" cy="105" r="34" fill="none" stroke="#8a1420" strokeWidth="3" />
      <circle cx="160" cy="105" r="13" fill="#14100e" />
      {[70, 105, 140, 175, 210, 245].map((x, i) => (
        <line key={x} className="anim-lash" x1={x} y1={i < 3 ? 88 - i * 8 : 72 + (i - 3) * 8} x2={x - 14 + i * 6} y2={34 + Math.abs(i - 2.5) * 7} stroke="#14100e" strokeWidth="4" strokeLinecap="round" />
      ))}
    </svg>
  );
  if (id === "lip") return (
    <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Lip blush animation">
      <defs><clipPath id="lip-clip"><path d="M45 105 Q105 55 160 88 Q215 55 275 105 Q215 165 160 158 Q105 165 45 105 Z" /></clipPath></defs>
      <g clipPath="url(#lip-clip)"><rect className="anim-lip-fill" x="40" y="45" width="240" height="130" fill="#c1272d" opacity="0.85" /></g>
      <path className="draw" d="M45 105 Q105 55 160 88 Q215 55 275 105 Q215 165 160 158 Q105 165 45 105 Z" stroke="#650d17" strokeWidth="3.5" {...stroke} />
      <path d="M45 105 Q160 122 275 105" stroke="#650d17" strokeWidth="2" {...stroke} />
      <g className="anim-brush">
        <line x1="235" y1="25" x2="185" y2="95" stroke="#8a6a4f" strokeWidth="7" strokeLinecap="round" />
        <path d="M185 95 L172 118 L196 112 Z" fill="#8a1420" />
      </g>
    </svg>
  );
  return (
    <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Red light therapy animation">
      <circle className="anim-glow" cx="160" cy="105" r="72" fill="#c1272d" opacity="0.22" />
      <path d="M85 38 Q160 8 235 38" stroke="#c9a227" strokeWidth="4" {...stroke} />
      {[95, 130, 160, 190, 225].map((x) => (
        <line key={x} className="draw" x1={x} y1="42" x2={x + (x - 160) / 4} y2="118" stroke="#c1272d" strokeWidth="3" strokeLinecap="round" />
      ))}
      <ellipse className="anim-stone" cx="160" cy="168" rx="72" ry="17" fill="#14100e" />
      <ellipse className="anim-stone" cx="160" cy="146" rx="54" ry="15" fill="#8a6a4f" />
      <ellipse className="anim-stone" cx="160" cy="127" rx="36" ry="12" fill="#d9bfa3" />
    </svg>
  );
}

export default function HomeRitual() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-station]").forEach((station) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: station, start: "top 82%", end: "top 28%", scrub: 0.6 },
          defaults: { ease: "none" },
        });
        station.querySelectorAll<SVGPathElement | SVGLineElement>(".draw").forEach((p) => {
          const len = p.getTotalLength();
          tl.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1 }, 0);
        });
        const q = (sel: string) => station.querySelectorAll(sel);
        const add = (sel: string, from: gsap.TweenVars, to: gsap.TweenVars, at: number) => {
          const els = q(sel);
          if (els.length) tl.fromTo(els, from, to, at);
        };
        add(".anim-thread-a", { rotation: -9, svgOrigin: "160 98" }, { rotation: 5, duration: 1 }, 0);
        add(".anim-thread-b", { rotation: 9, svgOrigin: "160 98" }, { rotation: -5, duration: 1 }, 0);
        add(".anim-lash", { scaleY: 0, transformOrigin: "bottom center" }, { scaleY: 1, duration: 0.7, stagger: 0.06 }, 0.15);
        add(".anim-iris", { scale: 0.55, svgOrigin: "160 105" }, { scale: 1, duration: 1 }, 0);
        add(".anim-lip-fill", { scaleX: 0, svgOrigin: "40 105" }, { scaleX: 1, duration: 1 }, 0);
        add(".anim-brush", { x: -150, rotation: -14, svgOrigin: "185 95" }, { x: 45, rotation: 8, duration: 1 }, 0);
        add(".anim-glow", { opacity: 0.04, scale: 0.65, svgOrigin: "160 105" }, { opacity: 0.3, scale: 1.15, duration: 1 }, 0);
        add(".anim-stone", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.14 }, 0.2);
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section id="salon-work" ref={root} className="bg-brand-dark py-24 text-cream lg:py-32">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="type-eyebrow text-gold-light">Inside the salon</p>
            <h2 className="type-h1 mt-4 max-w-2xl">Watch the salon <span className="type-italic text-gold-light">work.</span></h2>
          </div>
          <p className="type-lead max-w-sm text-cream/75">Keep scrolling — each treatment is done by your scroll, the way it is done at the chair.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {STATIONS.map((s) => (
            <article key={s.id} data-station className="arch bg-cream px-8 pb-10 pt-20 text-ink shadow-xl shadow-black/25 sm:px-14 sm:pt-24">
              <div className="flex items-baseline justify-between px-8 sm:px-12">
                <span className="type-h2 text-brand/40">{s.no}</span>
                <span className="type-eyebrow text-brown">Station {s.no}</span>
              </div>
              <div className="mx-auto mt-2 max-w-sm"><StationArt id={s.id} /></div>
              <h3 className="type-h3 mt-4 text-center">{s.title}</h3>
              <p className="type-body mx-auto mt-2 max-w-sm text-center text-muted">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
