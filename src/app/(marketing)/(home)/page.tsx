import HomeHero from "./components/home-hero";
import HomeRitual from "./components/home-ritual";
import HomeServices from "./components/home-services";
import HomePrices from "./components/home-prices";
import HomeOffer from "./components/home-offer";
import HomeAbout from "./components/home-about";
import HomeGallery from "./components/home-gallery";
import HomeFaq from "./components/home-faq";
import HomeContact from "./components/home-contact";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeRitual />
      <HomeServices />
      <HomePrices />
      <HomeOffer />
      <HomeAbout />
      <HomeGallery />
      <HomeFaq />
      <HomeContact />
    </>
  );
}
