import Brands from "../components/Brands.jsx";
import Categories from "../components/Categories.jsx";
import Hero from "../components/Hero.jsx";
import OfferBanner from "../components/OfferBanner.jsx";
import Products from "../components/Products.jsx";
import Reviews from "../components/Reviews.jsx";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Products />
      <OfferBanner />
      <Reviews />
      <Brands />
    </>
  );
}
