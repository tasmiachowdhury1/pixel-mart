import Categories from "@/components/home/categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TrendingProducts from "@/components/home/TrendingProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Hero from "@/components/shared/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <TrendingProducts />
      <WhyChooseUs />
    </main>
  );
}
