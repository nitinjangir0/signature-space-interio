
import AboutHero from "@/components/website/about/AboutHero";
import OurStory from "@/components/website/about/OurStory";
import MeetDesigner from "@/components/website/about/MeetDesigner";
import DesignPhilosophy from "@/components/website/about/DesignPhilosophy";
import AboutCTA from "@/components/website/about/AboutCTA";

export default function About() {
  return (
    <main className="bg-[#F4F1EA]">
      <AboutHero />
      <OurStory />
      <MeetDesigner />
      <DesignPhilosophy />
      <AboutCTA />
    </main>
  );
}
