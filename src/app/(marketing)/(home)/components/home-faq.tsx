"use client";
import { useState } from "react";
import { FAQS } from "@/lib/sensa-content";

export default function HomeFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-sand py-24 text-ink lg:py-32">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="type-eyebrow text-brand">Questions</p>
          <h2 className="type-h1 mt-4">Before you <span className="type-italic text-brand">book.</span></h2>
          <p className="type-lead mt-5 text-muted">Booking, location, red light therapy and packages — answered simply.</p>
        </div>
        <div className="lg:col-span-8">
          {FAQS.map((f, i) => (
            <div key={f.question} className="border-b border-tan">
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="type-h4">{f.question}</span>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand text-brand transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                </span>
              </button>
              {open === i && <p className="type-body-lg max-w-3xl pb-7 text-muted">{f.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
