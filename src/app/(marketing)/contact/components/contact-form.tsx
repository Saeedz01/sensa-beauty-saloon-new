"use client";

import { useState } from "react";
import { MENU_CATEGORIES } from "@/lib/sensa-service-menu";
import { SENSA, whatsappLink } from "@/lib/sensa-services";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<string, string>>;

const inputClass =
  "type-body w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-brand disabled:cursor-not-allowed disabled:bg-sand/70 disabled:text-muted";

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className="type-label mb-2 block text-ink">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      {children}
      {error && (
        <p role="alert" className="type-body-sm mt-2 text-brand">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [categoryId, setCategoryId] = useState("");
  const category = MENU_CATEGORIES.find((c) => c.id === categoryId);
  const isGeneral = categoryId === "general";

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (name.length < 2) next.name = "Please enter your full name.";
    if (phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Please enter a valid email address.";
    if (!categoryId) next.category = "Please choose a service category.";
    if (categoryId && !isGeneral && !String(data.get("service") ?? ""))
      next.service = "Please choose a service.";
    return next;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus("sending");
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      category: isGeneral ? "General question" : (category?.name ?? ""),
      service: isGeneral ? "" : String(data.get("service") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("success");
      form.reset();
      setCategoryId("");
    } catch {
      setStatus("error");
    }
  }

  const fallbackLink = whatsappLink(
    "Hello SenSa Beauty & Spa, I would like to book an appointment.",
  );

  return (
    <section className="border-t border-line bg-sand" aria-labelledby="booking-heading">
      <div className="site-container py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="type-eyebrow text-center text-brand">Booking Request</p>
          <h2 id="booking-heading" className="type-h2 mt-3 text-center text-ink">
            Tell us what you would{" "}
            <span className="type-italic text-brand">like to book.</span>
          </h2>
          <p className="type-lead mx-auto mt-4 max-w-xl text-center text-muted">
            Send your request and we will confirm your appointment with you
            directly by phone or WhatsApp.
          </p>

          {status === "success" ? (
            <div className="mt-10 rounded-3xl border border-line bg-sand p-8 text-center" role="status">
              <h3 className="type-h4 text-brand">Thank you — request sent.</h3>
              <p className="type-body mt-3 text-muted">
                We have received your booking request and will confirm with
                you soon. Need us sooner? Call {SENSA.phoneDisplay}.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="type-button-sm inline-flex min-h-11 items-center justify-center rounded-full border border-brand text-brand transition-colors hover:bg-brand hover:text-white mt-6"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-6 sm:grid-cols-2">
              <Field label="Full name" required error={errors.name}>
                <input name="name" type="text" autoComplete="name" required
                  placeholder="Your full name" className={inputClass} />
              </Field>
              <Field label="Phone" required error={errors.phone}>
                <input name="phone" type="tel" autoComplete="tel" required
                  placeholder="+1 ..." className={inputClass} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Email" required error={errors.email}>
                  <input name="email" type="email" autoComplete="email" required
                    placeholder="you@example.com" className={inputClass} />
                </Field>
              </div>
              <Field label="Service category" required error={errors.category}>
                <select
                  name="category"
                  required
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Choose a category</option>
                  {MENU_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                  <option value="general">General question</option>
                </select>
              </Field>
              <Field label="Service" required={!isGeneral} error={errors.service}>
                <select
                  name="service"
                  disabled={!category}
                  className={inputClass}
                  defaultValue=""
                  key={categoryId}
                >
                  <option value="">
                    {isGeneral
                      ? "No service needed"
                      : category
                        ? "Choose a service"
                        : "Choose a category first"}
                  </option>
                  {category?.services.map((s) => (
                    <option key={s.name} value={`${s.name} (${s.price})`}>
                      {s.name} — {s.price}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred date">
                <input
                  name="date"
                  type="date"
                  ref={(el) => {
                    if (el) el.min = new Date().toISOString().slice(0, 10);
                  }}
                  className={inputClass}
                />
              </Field>
              <Field label="Preferred time">
                <input name="time" type="time" className={inputClass} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Message (optional)">
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Anything we should know?"
                    className={`${inputClass} resize-y`}
                  />
                </Field>
              </div>

              {status === "error" && (
                <div className="rounded-2xl border border-brand/30 bg-cream p-5 sm:col-span-2" role="alert">
                  <p className="type-body text-ink">
                    Sorry, your request could not be sent just now. Please
                    reach us directly instead — we reply on WhatsApp and by phone.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={fallbackLink} target="_blank" rel="noreferrer" className="type-button-sm inline-flex min-h-11 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark !px-6 !py-3">
                      Book on WhatsApp
                    </a>
                    <a href={SENSA.phoneHref} className="type-button-sm inline-flex min-h-11 items-center justify-center rounded-full border border-brand text-brand transition-colors hover:bg-brand hover:text-white !px-6 !py-3">
                      Call {SENSA.phoneDisplay}
                    </a>
                  </div>
                </div>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="type-button inline-flex min-h-11 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending..." : "Send Booking Request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
