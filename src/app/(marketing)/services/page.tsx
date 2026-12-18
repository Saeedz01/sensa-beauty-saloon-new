import type { Metadata } from "next";
import ServicesHero from "./components/services-hero";
import ServicesCategoryNav from "./components/services-category-nav";
import ServicesMenu from "./components/services-menu";
import ServicesCta from "./components/services-cta";

export const metadata: Metadata = {
  title: "Services & Prices | SenSa Beauty & Spa, Ozone Park NY",
  description:
    "Every SenSa Beauty & Spa treatment with exact prices: brows and threading, waxing, facials and skin care, massage, red light therapy, eyelash extensions, permanent make up and special packages in Ozone Park, NY.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesCategoryNav />
      <ServicesMenu />
      <ServicesCta />
    </>
  );
}
