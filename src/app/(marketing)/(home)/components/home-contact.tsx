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
  const inputCls = "type-body w-full rounded-2xl border border-tan bg-white px-4 py-3.5 text-ink outline-none transition-colors focus:border-brand";
  return (
    <section id="contact" className="bg-sand py-24 text-ink lg:py-32">
      <div className="site-container">
        <p className="type-script-md text-brand">visit &amp; book</p>
        <h2 className="type-h1 mt-1 max-w-2xl">Your glow is <span className="type-italic text-brand">one message</span> away.</h2>
        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="arch relative h-full min-h-96 overflow-hidden border-4 border-white shadow-xl shadow-brown/20">
              <iframe title="SenSa Beauty and Spa location map" src={SENSA.mapEmbed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <div className="relative bg-white p-8 shadow-2xl shadow-brown/20 sm:p-12 lg:col-span-7">
            <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-sand" aria-hidden="true" />
            <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-sand" aria-hidden="true" />
            <div className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-dashed border-tan pb-7">
              <div>
                <p className="type-h3">{SENSA.addressLines[0]}</p>
                <p className="type-body-lg mt-1 text-muted">{SENSA.addressLines[1]}</p>
                <a href={SENSA.mapLink} target="_blank" rel="noreferrer" className="type-label mt-3 inline-block text-brand underline underline-offset-4">Get directions</a>
              </div>
              <a href={SENSA.phoneHref} className="type-h3 text-brand">{SENSA.phoneDisplay}</a>
            </div>
            <form onSubmit={submit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="bk-name" className="type-label mb-2 block text-ink/80">Your name</label>
                <input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="bk-service" className="type-label mb-2 block text-ink/80">Service</label>
                <select id="bk-service" value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
                  {PRICE_GROUPS.map((g) => <option key={g.id} value={g.title}>{g.title}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="bk-when" className="type-label mb-2 block text-ink/80">Preferred day &amp; time</label>
                <input id="bk-when" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="e.g. Saturday afternoon" className={inputCls} />
              </div>
              <button type="submit" className="btn-red type-button w-full">Send Booking on WhatsApp</button>
              <p className="type-caption text-center text-muted">Opens WhatsApp with your message ready — no third-party booking site.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
