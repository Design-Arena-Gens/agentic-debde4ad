import HeroBanner from "@/components/HeroBanner";
import FeaturedFoods from "@/components/FeaturedFoods";
import RemedyOfDay from "@/components/RemedyOfDay";
import AboutAyurveda from "@/components/AboutAyurveda";
import FoodRecommendation from "@/components/FoodRecommendation";

export default function Home() {
  return (
    <div className="space-y-16 pb-16">
      <HeroBanner />
      <FeaturedFoods />
      <RemedyOfDay />
      <AboutAyurveda />
      <FoodRecommendation />
    </div>
  );
}
