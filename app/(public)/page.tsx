import Hero from "@/components/homepage/hero";
import HomeSections from "@/components/homepage/home-sections";
import PreOrderFeastEvents from "@/components/homepage/pre-order-feast-events";
import FoodCategoryNav from "@/components/share/FoodCategoryNav";

export default function HomePage() {
  return (
    <div>
      <FoodCategoryNav />
      <Hero />
      <PreOrderFeastEvents />
      <HomeSections />
    </div>
  );
}
