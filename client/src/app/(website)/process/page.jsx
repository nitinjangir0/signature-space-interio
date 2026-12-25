
import ProcessHero from "@/components/website/process/ProcessHero";
import ProcessOverview from "@/components/website/process/ProcessOverview";
import ProcessSteps from "@/components/website/process/ProcessSteps";
import ProcessTimeline from "@/components/website/process/ProcessTimeline";
import ProcessCommitment from "@/components/website/process/ProcessCommitment";
import ProcessCTA from "@/components/website/process/ProcessCTA";

export const metadata = {
  title: "Our Design Process | Signature Space Interio",
  description:
    "Explore the design journey at Signature Space Interio, from initial consultation and concept planning to 3D visualisation, execution and final handover.",
};

export default function ProcessPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F1EA]">

      {/* Process Hero */}
      <ProcessHero />

      {/* Introduction to Our Process */}
      <ProcessOverview />

      {/* Detailed Design Stages */}
      <ProcessSteps />

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Our Commitment */}
      <ProcessCommitment />

      {/* Final Call to Action */}
      <ProcessCTA />

    </main>
  );
}
