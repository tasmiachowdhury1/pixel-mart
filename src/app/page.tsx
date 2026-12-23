import CallToAction from "@/components/home/CallToAction";
import Categories from "@/components/home/categories";
import CustomerReviews from "@/components/home/CustomerReviews";
import FeaturedCreators from "@/components/home/FeaturedCreators";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HowItWorks from "@/components/home/HowItWorks";
import TrendingProducts from "@/components/home/TrendingProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AiRecommendations from "@/components/products/AiRecommendations";
import Hero from "@/components/shared/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <AiRecommendations />
      <Categories />
      <FeaturedProducts />
      <TrendingProducts />
      <FeaturedCreators />
      <WhyChooseUs />
      <HowItWorks />
      <CustomerReviews />
      <CallToAction />
    </main>
  );
}
