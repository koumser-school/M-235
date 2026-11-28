import Header from "../components/Header";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories/>
        <FeaturedProducts />
      </main>
    </>
  );
}