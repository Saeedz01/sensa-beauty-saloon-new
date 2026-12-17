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
    <section id="prices" className="border-t border-hairline bg-porcelain py-20 text-ink lg:py-32">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="type-eyebrow text-forest">Price Menu</p>
          <h2 className="type-h1 mt-4">
            Honest prices,
            <br />
            <span className="type-italic text-forest">no surprises.</span>
          </h2>
          <p className="type-lead mt-5 text-stone">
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
                className={`type-button-sm min-h-11 rounded-full border px-5 py-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  active === g.id
                    ? "border-forest bg-forest text-cream shadow-lg shadow-forest/20"
                    : "border-hairline bg-paper text-ink hover:border-forest hover:text-forest"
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
          className="rounded-3xl border border-hairline bg-paper p-7 shadow-sm shadow-black/5 lg:col-span-8 lg:p-12"
        >
          <h3 className="type-h2 text-forest">{group.title}</h3>
          {group.note && (
            <p className="type-body mt-3 rounded-xl bg-mist px-4 py-3 text-forest">{group.note}</p>
          )}
          <ul className="mt-6 divide-y divide-hairline">
            {group.items.map((item) => (
              <li key={item.name} className="flex items-baseline gap-3 py-3.5">
                <span className="type-body-lg">{item.name}</span>
                <span className="flex-1 border-b border-dotted border-hairline" aria-hidden="true" />
                <span className="type-price whitespace-nowrap text-forest">{item.price}</span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(`Hello SenSa Beauty & Spa, I would like to book from: ${group.title}.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-forest type-button-sm mt-8"
          >
            Book {group.title}
          </a>
        </div>
      </div>
    </section>
  );
}
