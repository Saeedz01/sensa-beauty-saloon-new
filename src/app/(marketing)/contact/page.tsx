import type { Metadata } from "next";
import ContactHero from "./components/contact-hero";
import ContactInfo from "./components/contact-info";
import ContactForm from "./components/contact-form";

export const metadata: Metadata = {
  title: "Contact & Book | SenSa Beauty & Spa, Ozone Park NY",
  description:
    "Contact SenSa Beauty & Spa at 106-06 Liberty Ave, Ozone Park, NY 11417. Call or WhatsApp +1 646-474-0504, get directions, or send a booking request for threading, waxing, facials, massage, lashes and permanent make up.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
    </>
  );
}
