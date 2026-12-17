import Categories from "@/components/home/categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/shared/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
    </main>
  );
}
