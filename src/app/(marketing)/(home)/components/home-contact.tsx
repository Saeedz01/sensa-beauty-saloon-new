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
  const inputCls = "type-body w-full rounded-xl border border-tan bg-cream px-4 py-3.5 text-ink outline-none transition-colors focus:border-brand";
  return (
    <section id="contact" className="bg-cream py-24 text-ink lg:py-32">
      <div className="site-container">
        <p className="type-eyebrow text-brand">Visit &amp; Book</p>
        <h2 className="type-h1 mt-4 max-w-2xl">Your glow is <span className="type-italic text-brand">one message</span> away.</h2>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] border border-tan shadow-xl shadow-brown/10">
            <iframe title="SenSa Beauty and Spa location map" src={SENSA.mapEmbed} className="h-80 w-full border-0 lg:h-full lg:min-h-[28rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="rounded-[2rem] bg-ink p-8 text-cream lg:p-12">
            <p className="type-h3">{SENSA.addressLines[0]}</p>
            <p className="type-body-lg mt-1 text-cream/75">{SENSA.addressLines[1]}</p>
            <a href={SENSA.mapLink} target="_blank" rel="noreferrer" className="type-label mt-3 inline-block text-gold-light underline underline-offset-4">Get directions</a>
            <a href={SENSA.phoneHref} className="type-h3 mt-6 block text-gold-light">{SENSA.phoneDisplay}</a>
            <form onSubmit={submit} className="mt-9 space-y-4">
              <div>
                <label htmlFor="bk-name" className="type-label mb-2 block text-cream/85">Your name</label>
                <input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="bk-service" className="type-label mb-2 block text-cream/85">Service</label>
                <select id="bk-service" value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
                  {PRICE_GROUPS.map((g) => <option key={g.id} value={g.title}>{g.title}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="bk-when" className="type-label mb-2 block text-cream/85">Preferred day &amp; time</label>
                <input id="bk-when" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="e.g. Saturday afternoon" className={inputCls} />
              </div>
              <button type="submit" className="btn-gold type-button w-full">Send Booking on WhatsApp</button>
              <p className="type-caption text-center text-cream/60">Opens WhatsApp with your message ready — no third-party booking site.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
