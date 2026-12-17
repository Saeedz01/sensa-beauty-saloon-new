"use client";
import { useState } from "react";
import { FAQS } from "@/lib/sensa-content";

export default function HomeFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="border-t border-hairline bg-paper py-20 text-ink lg:py-28">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="type-eyebrow text-forest">Questions</p>
          <h2 className="type-h1 mt-4">Before you <span className="type-italic text-forest">book.</span></h2>
          <p className="type-lead mt-5 text-stone">Booking, location, red light therapy and packages — answered simply.</p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          {FAQS.map((f, i) => (
            <div key={f.question} className="border-b border-hairline first:border-t">
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="type-h4">{f.question}</span>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest text-forest transition-all duration-300 ${open === i ? "rotate-45 bg-forest text-porcelain" : ""}`} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                </span>
              </button>
              {open === i && <p className="type-body-lg max-w-2xl pb-7 text-stone">{f.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
