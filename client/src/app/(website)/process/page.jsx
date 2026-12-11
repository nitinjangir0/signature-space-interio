
const processSteps = [
  {
    number: "01",
    title: "Consultation",
    subtitle: "Understanding Your Vision",
    text: "We begin by understanding your requirements, lifestyle, preferences, space and budget.",
    details: [
      "Discuss your design preferences",
      "Understand space requirements",
      "Discuss budget and expectations",
      "Initial project planning",
    ],
  },
  {
    number: "02",
    title: "Concept & Planning",
    subtitle: "Building The Design Direction",
    text: "Our team develops a design concept based on your requirements, including layouts, materials and the overall aesthetic.",
    details: [
      "Space planning and layouts",
      "Design theme and concept",
      "Material and finish selection",
      "Project proposal and quotation",
    ],
  },
  {
    number: "03",
    title: "3D Visualization",
    subtitle: "See Your Space Before Execution",
    text: "We present 3D design concepts to help you understand how your space will look before the execution stage.",
    details: [
      "3D interior views",
      "Furniture and lighting concepts",
      "Material and colour combinations",
      "Design review and final approval",
    ],
  },
  {
    number: "04",
    title: "Execution",
    subtitle: "Turning Designs Into Reality",
    text: "After design approval, the execution process begins with coordination, workmanship and attention to every detail.",
    details: [
      "Material procurement",
      "Site coordination",
      "Furniture and interior work",
      "Quality and progress checks",
    ],
  },
  {
    number: "05",
    title: "Final Handover",
    subtitle: "Your Space, Ready To Experience",
    text: "We complete the finishing touches, review the work and hand over your finished space.",
    details: [
      "Final quality inspection",
      "Finishing and detailing",
      "Project review with client",
      "Final handover",
    ],
  },
];

const paymentStages = [
  {
    number: "01",
    title: "Project Confirmation",
    text: "The booking or initial advance is paid after the proposal and project scope are agreed upon.",
    note: "Project booking",
  },
  {
    number: "02",
    title: "Design & Approval",
    text: "The agreed design-stage payment is made as per the quotation before proceeding with the next design milestone.",
    note: "Design stage",
  },
  {
    number: "03",
    title: "Execution Payments",
    text: "Execution payments are made in agreed installments based on project progress and material or work milestones.",
    note: "Work in progress",
  },
  {
    number: "04",
    title: "Final Payment",
    text: "The remaining balance is settled according to the agreed payment terms at the time of project completion and handover.",
    note: "Project completion",
  },
];

function ProcessStep({ step }) {
  return (
    <article className="relative border border-[#5A3E2B]/15 bg-[#FBF9F3] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#87A96B] hover:shadow-[0_16px_40px_rgba(90,62,43,0.07)] sm:p-9">

      <div className="flex items-center justify-between">
        <span className="font-serif text-4xl text-[#87A96B]">
          {step.number}
        </span>

        <span className="h-px w-12 bg-[#D5851F]" />
      </div>

      <p className="mt-9 text-[10px] font-semibold uppercase tracking-[2px] text-[#D5851F]">
        {step.subtitle}
      </p>

      <h3 className="mt-3 font-serif text-2xl text-[#5A3E2B]">
        {step.title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-[#5A3E2B]/75">
        {step.text}
      </p>

      <div className="mt-7 border-t border-[#5A3E2B]/15 pt-6">
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[1.5px] text-[#87A96B]">
          What happens
        </p>

        <ul className="space-y-3">
          {step.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-3 text-xs leading-5 text-[#5A3E2B]/80"
            >
              <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5851F]" />
              {detail}
            </li>
          ))}
        </ul>
      </div>

    </article>
  );
}

function PaymentCard({ stage }) {
  return (
    <div className="flex gap-5 border-b border-[#F7F4EA]/15 py-7 last:border-0">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#87A96B]/50 font-serif text-lg text-[#87A96B]">
        {stage.number}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl text-[#F7F4EA]">
            {stage.title}
          </h3>

          <span className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#D5851F]">
            {stage.note}
          </span>
        </div>

        <p className="mt-3 text-sm leading-7 text-[#F7F4EA]/70">
          {stage.text}
        </p>
      </div>

    </div>
  );
}

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EA]">

      {/* HERO SECTION */}
      <section className="px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:px-12">

        <div className="mx-auto max-w-[1200px]">

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#D5851F]" />
            <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#87A96B]">
              Signature Space Interio
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">

            <h1 className="font-serif text-5xl leading-[1.12] tracking-tight text-[#5A3E2B] sm:text-6xl lg:text-7xl">
              From First Idea
              <br />
              <span className="italic text-[#87A96B]">
                To Final Handover.
              </span>
            </h1>

            <p className="max-w-[420px] text-sm leading-8 text-[#5A3E2B]/75 sm:text-base">
              A thoughtfully planned journey, where every stage
              is designed to make your interior project clear,
              organized and seamless.
            </p>

          </div>

          <div className="mt-12 h-px bg-[#5A3E2B]/20" />

          <div className="mt-5 flex flex-wrap justify-between gap-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#5A3E2B]/60">
            <span>Our Working Process</span>
            <span>Plan · Design · Execute · Deliver</span>
          </div>

        </div>
      </section>

      {/* PROCESS INTRO */}
      <section className="px-5 pb-14 sm:px-8 lg:px-12">

        <div className="mx-auto grid max-w-[1200px] gap-8 border-l-2 border-[#87A96B] pl-6 sm:pl-10 md:grid-cols-2 md:items-center">

          <h2 className="font-serif text-3xl leading-tight text-[#5A3E2B] sm:text-4xl">
            A clear process.
            <br />
            <span className="italic text-[#87A96B]">
              A thoughtful experience.
            </span>
          </h2>

          <p className="max-w-[500px] text-sm leading-8 text-[#5A3E2B]/70">
            We believe a successful interior project starts with
            proper planning and clear communication. Every stage
            has a purpose, keeping you informed as your space
            takes shape.
          </p>

        </div>
      </section>

      {/* FIVE PROCESS STEPS */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">

        <div className="mx-auto max-w-[1200px]">

          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              The Journey
            </p>

            <h2 className="mt-4 font-serif text-3xl text-[#5A3E2B] sm:text-4xl">
              How We Work
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <ProcessStep key={step.number} step={step} />
            ))}
          </div>

        </div>
      </section>

      {/* PAYMENT SECTION */}
      <section className="bg-[#5A3E2B] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#D5851F]" />
              <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#87A96B]">
                Payment Structure
              </p>
            </div>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#F7F4EA] sm:text-5xl">
              Clear Payments.
              <br />
              <span className="italic text-[#87A96B]">
                No Confusion.
              </span>
            </h2>

            <p className="mt-6 max-w-[420px] text-sm leading-8 text-[#F7F4EA]/70">
              We follow a milestone-based payment approach.
              Payment stages, amounts and due dates are discussed
              and documented in your project quotation before
              the work begins.
            </p>

            <div className="mt-9 border border-[#87A96B]/30 bg-white/[0.04] p-5">
              <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#D5851F]">
                Important
              </p>

              <p className="mt-3 text-sm leading-7 text-[#F7F4EA]/75">
                Your final payment schedule depends on the project
                scope, selected materials and mutually agreed
                terms. The exact amounts will be shared in your
                approved quotation.
              </p>
            </div>
          </div>

          <div className="border-t border-[#F7F4EA]/15 lg:border-l lg:border-t-0 lg:pl-10">
            {paymentStages.map((stage) => (
              <PaymentCard key={stage.number} stage={stage} />
            ))}
          </div>

        </div>
      </section>

      {/* PROJECT TERMS */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">

        <div className="mx-auto max-w-[1200px]">

          <div className="max-w-[650px]">
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              A Few Things To Know
            </p>

            <h2 className="mt-4 font-serif text-3xl text-[#5A3E2B] sm:text-4xl">
              Clear Expectations,
              <br />
              Better Experience.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            <div className="border border-[#5A3E2B]/15 bg-[#FBF9F3] p-7">
              <span className="font-serif text-2xl text-[#87A96B]">01</span>
              <h3 className="mt-6 font-serif text-xl text-[#5A3E2B]">
                Written Quotation
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#5A3E2B]/70">
                Project scope, included work, materials and
                payment milestones should be clearly mentioned
                in the approved quotation.
              </p>
            </div>

            <div className="border border-[#5A3E2B]/15 bg-[#FBF9F3] p-7">
              <span className="font-serif text-2xl text-[#87A96B]">02</span>
              <h3 className="mt-6 font-serif text-xl text-[#5A3E2B]">
                Design Changes
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#5A3E2B]/70">
                Any changes after design approval should be
                discussed first, including their possible
                impact on cost and project timeline.
              </p>
            </div>

            <div className="border border-[#5A3E2B]/15 bg-[#FBF9F3] p-7">
              <span className="font-serif text-2xl text-[#87A96B]">03</span>
              <h3 className="mt-6 font-serif text-xl text-[#5A3E2B]">
                Project Timeline
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#5A3E2B]/70">
                The estimated timeline is shared according
                to project size, approvals, material availability
                and execution requirements.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#87A96B]/15 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              Start Your Project
            </p>

            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight text-[#5A3E2B] sm:text-4xl">
              Have a project in mind?
              <br />
              <span className="italic text-[#87A96B]">
                Let's plan it together.
              </span>
            </h2>

            <p className="mt-4 max-w-[500px] text-sm leading-7 text-[#5A3E2B]/70">
              Share your ideas with us and take the first
              step towards your thoughtfully designed space.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex w-fit items-center gap-4 rounded-full bg-[#5A3E2B] px-7 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-[#F7F4EA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#87A96B]"
          >
            Start Consultation
            <span className="text-[#D5851F]">↗</span>
          </a>

        </div>
      </section>

    </main>
  );
}
