"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  { title: "Cleanse", text: "Rose petals fall in first — a gentle deep cleanse that prepares your skin." },
  { title: "Nourish", text: "Golden oil pours in, drop by drop, like coffee into a cup — massage and red light warmth." },
  { title: "Shape", text: "Cream swirls and the thread sweeps across — precise brows, lashes and smooth skin." },
  { title: "Glow", text: "Everything comes together. The SenSa ritual is complete — where beauty meets confidence." },
];
const PETALS = [
  { x: 150, y: 300, r: -30, c: "#c1272d" }, { x: 205, y: 330, r: 20, c: "#8a1420" },
  { x: 255, y: 300, r: 45, c: "#c1272d" }, { x: 180, y: 350, r: 70, c: "#e3c878" },
  { x: 235, y: 355, r: -55, c: "#c1272d" }, { x: 205, y: 285, r: 10, c: "#8a1420" },
];

export default function HomeRitual() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const swirl = root.current?.querySelector<SVGPathElement>(".ritual-swirl");
        const thread = root.current?.querySelector<SVGPathElement>(".ritual-thread");
        [swirl, thread].forEach((p) => {
          if (!p) return;
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.set(".ritual-petal", { y: -260, opacity: 0, rotation: -70, transformOrigin: "center" });
        gsap.set(".ritual-drop", { y: -190, opacity: 0 });
        gsap.set(".ritual-stream", { scaleY: 0, svgOrigin: "205 60", opacity: 0 });
        gsap.set(".ritual-cream", { scale: 0.4, opacity: 0, transformOrigin: "center" });
        gsap.set(".ritual-mono", { scale: 0.5, opacity: 0, transformOrigin: "center" });
        gsap.set(".ritual-step", { opacity: 0, y: 24 });
        gsap.set(".ritual-step-0", { opacity: 1, y: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=260%", scrub: 0.7, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
        });
        tl.to(".ritual-petal", { y: 0, opacity: 1, rotation: 0, stagger: 0.12, duration: 1 })
          .to(".ritual-step-0", { opacity: 0, y: -24, duration: 0.4 }, 0.9)
          .to(".ritual-step-1", { opacity: 1, y: 0, duration: 0.4 }, 1.1)
          .to(".ritual-stream", { scaleY: 1, opacity: 1, duration: 0.7 }, 1.1)
          .to(".ritual-drop", { y: 0, opacity: 1, stagger: 0.15, duration: 0.8 }, 1.2)
          .to(".ritual-stream", { opacity: 0, duration: 0.3 }, 2.0)
          .to(".ritual-step-1", { opacity: 0, y: -24, duration: 0.4 }, 2.0)
          .to(".ritual-step-2", { opacity: 1, y: 0, duration: 0.4 }, 2.2)
          .to(".ritual-cream", { scale: 1, opacity: 1, duration: 0.8 }, 2.2)
          .to(".ritual-swirl", { strokeDashoffset: 0, duration: 0.9 }, 2.3)
          .to(".ritual-thread", { strokeDashoffset: 0, duration: 0.8 }, 2.7)
          .to(".ritual-step-2", { opacity: 0, y: -24, duration: 0.4 }, 3.4)
          .to(".ritual-step-3", { opacity: 1, y: 0, duration: 0.4 }, 3.6)
          .to(".ritual-mono", { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.6)" }, 3.6)
          .to(".ritual-glow", { opacity: 0.85, scale: 1.15, transformOrigin: "center", duration: 0.8 }, 3.6)
          .to({}, { duration: 0.5 });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="ritual" className="relative overflow-hidden bg-cream text-ink">
      <div className="site-container grid min-h-screen items-center gap-8 py-24 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <p className="type-eyebrow text-brand">The SenSa Ritual</p>
          <h2 className="type-h1 mt-4">Keep scrolling.<br /><span className="type-italic text-brand">Watch it assemble.</span></h2>
          <div className="relative mt-10 min-h-40">
            {STEPS.map((s, i) => (
              <div key={s.title} className={`ritual-step ritual-step-${i} ${i === 0 ? "" : "absolute inset-0"}`}>
                <p className="type-overline text-brown">Step {i + 1} of 4</p>
                <h3 className="type-h2 mt-2 text-brand">{s.title}</h3>
                <p className="type-lead mt-3 max-w-md text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-2" aria-hidden="true">
            {STEPS.map((s) => <span key={s.title} className="h-1 w-12 rounded-full bg-tan" />)}
          </div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-md lg:order-2">
          <svg viewBox="0 0 410 470" className="w-full" role="img" aria-label="Animation of rose petals, golden oil, cream and thread assembling into the SenSa monogram">
            <defs>
              <radialGradient id="ritualGlow" cx="50%" cy="55%" r="55%">
                <stop offset="0%" stopColor="#e3c878" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#e3c878" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="oilGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e3c878" /><stop offset="100%" stopColor="#c9a227" />
              </linearGradient>
            </defs>
            <circle className="ritual-glow" cx="205" cy="280" r="165" fill="url(#ritualGlow)" opacity="0.25" />
            <path d="M55 450 V205 a150 150 0 0 1 300 0 V450" fill="none" stroke="#c9a227" strokeWidth="2" />
            <path d="M75 450 V210 a130 130 0 0 1 260 0 V450" fill="#f3e7d7" stroke="#d9bfa3" strokeWidth="1" />
            <path className="ritual-stream" d="M205 60 v205" stroke="url(#oilGrad)" strokeWidth="7" strokeLinecap="round" />
            {[235, 262, 289].map((y, i) => (
              <path key={y} className="ritual-drop" d={`M205 ${y} c10 14 14 22 14 30 a14 14 0 1 1 -28 0 c0-8 4-16 14-30Z`} fill="url(#oilGrad)" opacity={1 - i * 0.18} />
            ))}
            <ellipse className="ritual-cream" cx="205" cy="322" rx="105" ry="34" fill="#fff8ec" stroke="#e4d3bd" />
            <path className="ritual-swirl" d="M120 322 q42-30 85 0 q43 30 85 0 M145 338 q30-20 60 0 q30 20 60 0" fill="none" stroke="#c9a227" strokeWidth="3" strokeLinecap="round" />
            {PETALS.map((p, i) => (
              <g key={i} className="ritual-petal">
                <path transform={`translate(${p.x} ${p.y}) rotate(${p.r})`} d="M0-20 C13-7 16 7 0 22 C-16 7-13-7 0-20Z" fill={p.c} opacity="0.92" />
              </g>
            ))}
            <path className="ritual-thread" d="M70 255 Q205 205 340 255" fill="none" stroke="#8a1420" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M105 345 h200 l-22 62 a18 18 0 0 1-17 12 H144 a18 18 0 0 1-17-12 Z" fill="#14100e" />
            <path d="M105 345 h200" stroke="#c9a227" strokeWidth="4" strokeLinecap="round" />
            <g className="ritual-mono">
              <circle cx="205" cy="382" r="27" fill="none" stroke="#c9a227" strokeWidth="1.6" />
              <path d="M218 368c-2.6-3-6.4-4.2-10.2-3.2-4.6 1.2-7.4 4.6-6.9 8.7.5 4.5 4.7 6.1 9 7.4 3.8 1.1 6.8 2.2 7.1 5 .3 3.4-3 5.8-7.1 5.8-3.8 0-7.4-1.8-9.7-4.8" fill="none" stroke="#e3c878" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
