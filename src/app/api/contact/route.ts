import { NextResponse } from "next/server";

/*
 * Booking-request email endpoint.
 *
 * Delivery: Resend when RESEND_API_KEY is configured, otherwise
 * FormSubmit's AJAX endpoint. Recipient is CONTACT_TO_EMAIL,
 * defaulting to the client's inbox. The address stays server-side
 * only and is never rendered on the page. If delivery fails the
 * route returns an error so the form can honestly offer
 * WhatsApp/call instead of pretending the request was sent.
 * Note: FormSubmit sends a one-time activation email to the client
 * on first use; she must click it once before deliveries start.
 */

type Payload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  category?: unknown;
  service?: unknown;
  date?: unknown;
  time?: unknown;
  message?: unknown;
};

const text = (value: unknown, max = 500) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const name = text(body.name, 120);
  const phone = text(body.phone, 40);
  const email = text(body.email, 160);
  const category = text(body.category, 120);
  const service = text(body.service, 200);
  const date = text(body.date, 20);
  const time = text(body.time, 20);
  const message = text(body.message, 2000);

  const invalid =
    name.length < 2 ||
    phone.replace(/\D/g, "").length < 7 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !category ||
    (category !== "General question" && !service);
  if (invalid) {
    return NextResponse.json({ error: "validation" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "sabrinabeauty06@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  const subject = service
    ? `Booking request: ${service} — ${name}`
    : `Website enquiry from ${name}`;
  const lines = [
    "New booking request from the SenSa Beauty & Spa website.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Category: ${category}`,
    service ? `Service: ${service}` : null,
    date ? `Preferred date: ${date}` : null,
    time ? `Preferred time: ${time}` : null,
    message ? `\nMessage:\n${message}` : null,
  ].filter((line): line is string => line !== null);

  if (apiKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `SenSa Beauty & Spa Website <${from}>`,
        to: [to],
        reply_to: email,
        subject,
        text: lines.join("\n"),
      }),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "email_send_failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  // No Resend key: deliver through FormSubmit's AJAX endpoint.
  const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: subject,
      _template: "table",
      _replyto: email,
      name,
      phone,
      email,
      category,
      service: service || "—",
      "preferred date": date || "—",
      "preferred time": time || "—",
      message: message || "—",
    }),
  });
  const result = (await res.json().catch(() => null)) as {
    success?: string | boolean;
  } | null;
  const sent =
    res.ok && (result?.success === true || result?.success === "true");
  if (!sent) {
    return NextResponse.json({ error: "email_send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
