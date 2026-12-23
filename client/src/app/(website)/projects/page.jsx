import ProjectsHero from "@/components/website/ProjectsHero";
import ProjectsSection from "@/components/website/ProjectsSection";
import ProjectPhilosophy from "@/components/website/ProjectPhilosophy";
import ProjectCTA from "@/components/website/ProjectCTA";

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsHero />
      <ProjectsSection variant="projects" />
      <ProjectPhilosophy />
      <ProjectCTA />
    </main>
  );
}