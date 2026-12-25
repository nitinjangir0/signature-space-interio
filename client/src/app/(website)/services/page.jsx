
import ServicesHero from "@/components/website/services/ServicesHero";
import ServicesList from "@/components/website/services/ServicesList";
import DesignApproach from "@/components/website/services/DesignApproach";
import ServicesBenefits from "@/components/website/services/ServicesBenefits";
import ServicesCTA from "@/components/website/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#F4F1EA]">
      <ServicesHero />

      <ServicesList variant="services" />

      <DesignApproach />

      <ServicesBenefits />

      <ServicesCTA />
    </main>
  );
}
