import Categories from "@/components/home/categories";
import Hero from "@/components/shared/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
    </main>
  );
}
