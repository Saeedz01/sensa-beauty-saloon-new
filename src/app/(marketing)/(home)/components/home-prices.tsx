"use client";
import { useRef, useState } from "react";
import { PRICE_GROUPS, whatsappLink } from "@/lib/sensa-services";

export default function HomePrices() {
  const [active, setActive] = useState(PRICE_GROUPS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = PRICE_GROUPS.find((g) => g.id === active) ?? PRICE_GROUPS[0];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = PRICE_GROUPS.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(PRICE_GROUPS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="prices" className="bg-sand py-24 text-ink lg:py-32">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="type-eyebrow text-brand">Price Menu</p>
          <h2 className="type-h1 mt-4">
            Honest prices,
            <br />
            <span className="type-italic text-brand">no surprises.</span>
          </h2>
          <p className="type-lead mt-5 text-muted">
            Every price from the SenSa menu. Choose a category, then book on WhatsApp.
          </p>
          <div
            className="mt-9 flex flex-wrap gap-2 lg:flex-col lg:items-start"
            role="tablist"
            aria-label="Price categories"
          >
            {PRICE_GROUPS.map((g, i) => (
              <button
                key={g.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`price-tab-${g.id}`}
                aria-selected={active === g.id}
                aria-controls="price-panel"
                tabIndex={active === g.id ? 0 : -1}
                onClick={() => setActive(g.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`type-button-sm min-h-11 rounded-full border px-5 py-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  active === g.id
                    ? "border-brand bg-brand text-cream shadow-lg shadow-brand/25"
                    : "border-brown/40 bg-cream/60 text-ink hover:border-brand hover:text-brand"
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </div>
        <div
          id="price-panel"
          role="tabpanel"
          aria-labelledby={`price-tab-${group.id}`}
          className="rounded-[2rem] border border-gold/40 bg-cream p-7 shadow-xl shadow-brown/15 lg:col-span-8 lg:p-12"
        >
          <h3 className="type-h2 text-brand">{group.title}</h3>
          {group.note && (
            <p className="type-body mt-3 rounded-xl bg-sand px-4 py-3 text-brown">{group.note}</p>
          )}
          <ul className="mt-6 divide-y divide-line">
            {group.items.map((item) => (
              <li key={item.name} className="flex items-baseline gap-3 py-3.5">
                <span className="type-body-lg">{item.name}</span>
                <span className="flex-1 border-b border-dotted border-tan" aria-hidden="true" />
                <span className="type-price whitespace-nowrap text-brand">{item.price}</span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book from: ${group.title}.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-red type-button-sm mt-8"
          >
            Book {group.title}
          </a>
        </div>
      </div>
    </section>
  );
}
