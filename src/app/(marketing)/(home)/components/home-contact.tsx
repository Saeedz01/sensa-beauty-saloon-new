"use client";
import { useState } from "react";
import { PRICE_GROUPS, SENSA, whatsappLink } from "@/lib/sensa-services";

export default function HomeContact() {
  const [name, setName] = useState("");
  const [service, setService] = useState(PRICE_GROUPS[0].title);
  const [when, setWhen] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello SenSa Beauty & Spa, I would like to book an appointment.\nName: ${name || "-"}\nService: ${service}\nPreferred time: ${when || "-"}`;
    window.open(whatsappLink(msg), "_blank", "noreferrer");
  };
  const inputCls = "type-body w-full rounded-xl border border-hairline bg-paper px-4 py-3.5 text-ink outline-none transition-colors focus:border-forest";
  return (
    <section id="contact" className="bg-porcelain py-20 text-ink lg:py-28">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="type-eyebrow text-forest">Visit &amp; Book</p>
          <h2 className="type-h1 mt-4">Your glow is <span className="type-italic text-forest">one message</span> away.</h2>
          <p className="type-lead mt-5 text-stone">Tell us the treatment and your preferred time — we confirm with you directly on WhatsApp.</p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="rounded-[1.5rem] bg-forest p-8 text-porcelain sm:p-10 lg:col-span-5">
            <p className="type-eyebrow text-gold-light">SenSa Beauty &amp; Spa</p>
            <p className="type-h2 mt-5">{SENSA.addressLines[0]}</p>
            <p className="type-body-lg mt-1 text-porcelain/85">{SENSA.addressLines[1]}</p>
            <div className="gold-rule my-8" aria-hidden="true" />
            <p className="type-overline text-porcelain/70">Call or WhatsApp</p>
            <a href={SENSA.phoneHref} className="type-h3 mt-2 block text-porcelain underline-offset-4 hover:underline">{SENSA.phoneDisplay}</a>
            <p className="type-body mt-6 text-porcelain/85">
              Licensed aesthetician. Threading, facials, lashes, massage,
              permanent make up and packages — book by phone or WhatsApp.
            </p>
            <a href={SENSA.mapLink} target="_blank" rel="noreferrer" className="btn-gold type-button-sm mt-8">Get Directions</a>
          </div>
          <form onSubmit={submit} className="rounded-[1.5rem] border border-hairline bg-paper p-8 sm:p-10 lg:col-span-7">
            <h3 className="type-h3">Book an appointment</h3>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className="type-label mb-2 block text-ink/80">Your name</label>
                <input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="bk-when" className="type-label mb-2 block text-ink/80">Preferred day &amp; time</label>
                <input id="bk-when" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="e.g. Saturday afternoon" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bk-service" className="type-label mb-2 block text-ink/80">Service</label>
                <select id="bk-service" value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
                  {PRICE_GROUPS.map((g) => <option key={g.id} value={g.title}>{g.title}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" className="btn-forest type-button mt-7 w-full">Send Booking on WhatsApp</button>
            <p className="type-caption mt-4 text-center text-stone">Opens WhatsApp with your message ready — no third-party booking site.</p>
          </form>
        </div>
        <div className="relative mt-8 h-80 overflow-hidden rounded-[1.5rem] border border-hairline bg-paper lg:h-96">
          <iframe title="SenSa Beauty and Spa location map" src={SENSA.mapEmbed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
