
import InsightsHero from "@/components/website/insights/InsightsHero";
import FeaturedArticle from "@/components/website/insights/FeaturedArticle";
import LatestInsights from "@/components/website/insights/LatestInsights";
import RahulExpertSection from "@/components/website/insights/RahulExpertSection";
import FAQSection from "@/components/website/insights/FAQSection";
import InsightsCTA from "@/components/website/insights/InsightsCTA";

export default function InsightsPage() {
  return (
    <main className="overflow-hidden bg-[#F4F1EA]">

      <InsightsHero />

      <FeaturedArticle />

      <LatestInsights />

      <RahulExpertSection />

      <FAQSection />

      <InsightsCTA />

    </main>
  );
}
