import { BOOK_LINK, PRICE_GROUPS, SENSA } from "@/lib/sensa-services";

export default function HomePrices() {
  return (
    <section id="prices" className="bg-sand py-24 text-ink lg:py-32">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="type-script-md text-brand">the menu</p>
          <h2 className="type-h1 mt-1">Honest prices, <span className="type-italic text-brand">printed plain.</span></h2>
          <p className="type-lead mt-5 text-muted">Every price from the SenSa menu — no surprises at the counter.</p>
        </div>
        <div className="relative mx-auto mt-14 max-w-5xl bg-white px-6 py-12 shadow-2xl shadow-brown/20 sm:px-12">
          <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-sand" aria-hidden="true" />
          <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-sand" aria-hidden="true" />
          <div className="border-b-2 border-dashed border-tan pb-8 text-center">
            <p className="type-script-md text-ink">SenSa</p>
            <p className="type-eyebrow mt-1 text-brown">Beauty &amp; Spa · {SENSA.addressLines.join(", ")}</p>
          </div>
          <div className="mt-10 columns-1 gap-14 md:columns-2">
            {PRICE_GROUPS.map((g) => (
              <div key={g.id} className="mb-10 break-inside-avoid">
                <h3 className="type-h4 flex items-center gap-3 text-brand">
                  {g.title}
                  <span className="h-px flex-1 bg-gold" aria-hidden="true" />
                </h3>
                {g.note && <p className="type-body-sm mt-2 italic text-muted">{g.note}</p>}
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((item) => (
                    <li key={item.name} className="flex items-baseline">
                      <span className="type-body">{item.name}</span>
                      <span className="mx-3 flex-1 border-b border-dotted border-brown/50" aria-hidden="true" />
                      <span className="type-price whitespace-nowrap text-brand">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t-2 border-dashed border-tan pt-8 text-center">
            <p className="type-body text-muted">Ready when you are — {SENSA.phoneDisplay}</p>
            <a href={BOOK_LINK} target="_blank" rel="noreferrer" className="btn-red type-button mt-5">Book on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
