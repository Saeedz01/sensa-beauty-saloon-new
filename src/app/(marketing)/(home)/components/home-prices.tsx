"use client";
import { useState } from "react";
import { PRICE_GROUPS, whatsappLink } from "@/lib/sensa-services";

export default function HomePrices() {
  const [active, setActive] = useState(PRICE_GROUPS[0].id);
  const group = PRICE_GROUPS.find((g) => g.id === active) ?? PRICE_GROUPS[0];
  return (
    <section id="prices" className="bg-sand py-24 text-ink lg:py-32">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="type-eyebrow text-brand">Price Menu</p>
          <h2 className="type-h1 mt-4">Honest prices,<br /><span className="type-italic text-brand">no surprises.</span></h2>
          <p className="type-lead mt-5 text-muted">Every price from the SenSa menu. Choose a category, then book on WhatsApp.</p>
          <div className="mt-9 flex flex-wrap gap-2 lg:flex-col lg:items-start" role="tablist" aria-label="Price categories">
            {PRICE_GROUPS.map((g) => (
              <button key={g.id} type="button" role="tab" aria-selected={active === g.id} onClick={() => setActive(g.id)}
                className={`type-button-sm rounded-full border px-5 py-2.5 transition-all ${active === g.id ? "border-brand bg-brand text-cream" : "border-brown/40 text-ink hover:border-brand hover:text-brand"}`}>
                {g.title}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] bg-cream p-7 shadow-xl shadow-brown/15 lg:col-span-8 lg:p-12" role="tabpanel">
          <h3 className="type-h2 text-brand">{group.title}</h3>
          {group.note && <p className="type-body mt-3 rounded-xl bg-sand px-4 py-3 text-brown">{group.note}</p>}
          <ul className="mt-6 divide-y divide-line">
            {group.items.map((item) => (
              <li key={item.name} className="flex items-baseline gap-3 py-3.5">
                <span className="type-body-lg">{item.name}</span>
                <span className="flex-1 border-b border-dotted border-tan" aria-hidden="true" />
                <span className="type-price text-brand">{item.price}</span>
              </li>
            ))}
          </ul>
          <a href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book from: ${group.title}.`)} target="_blank" rel="noreferrer" className="btn-red type-button-sm mt-8">Book {group.title}</a>
        </div>
      </div>
    </section>
  );
}
