
const steps = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Consultation & Understanding",
    description:
      "Every successful project begins with a conversation. We understand your lifestyle, design preferences, space requirements and budget to establish a clear direction for the project.",
    details: [
      "Initial consultation",
      "Lifestyle & requirement analysis",
      "Site understanding",
      "Budget & project discussion",
    ],
    image: "/images/project-residential.png",
    imageAlt: "Thoughtfully designed residential interior",
  },
  {
    number: "02",
    label: "IMAGINE",
    title: "Concept & Design Planning",
    description:
      "We translate your ideas into a thoughtful design concept. From layouts and space planning to colours and materials, every element is considered to create a balanced and functional space.",
    details: [
      "Design concept development",
      "Space planning & layouts",
      "Colour and material selection",
      "Design refinement",
    ],
    image: "/images/project-contemporary.png",
    imageAlt: "Contemporary interior design concept",
  },
  {
    number: "03",
    label: "VISUALISE",
    title: "3D Design & Visualization",
    description:
      "Before execution begins, we help you visualise the proposed space through detailed 3D designs. This allows you to understand the look, feel and functionality of your interiors.",
    details: [
      "Detailed 3D visualisation",
      "Material & finish previews",
      "Lighting and furniture details",
      "Design approvals",
    ],
    image: "/images/project-bedroom.png",
    imageAlt: "Bedroom interior design visualisation",
  },
  {
    number: "04",
    label: "CREATE",
    title: "Execution & Implementation",
    description:
      "Once the design is finalised, we move towards execution with careful coordination, material detailing and attention to workmanship to bring the approved design into reality.",
    details: [
      "Site execution coordination",
      "Material & finish implementation",
      "Workmanship monitoring",
      "Quality and progress checks",
    ],
    image: "/images/project-kitchen.png",
    imageAlt: "Modern modular kitchen interior execution",
  },
  {
    number: "05",
    label: "COMPLETE",
    title: "Final Handover",
    description:
      "The final stage is about bringing everything together. We review the completed space, check finishing details and ensure the result reflects the approved design vision.",
    details: [
      "Final quality inspection",
      "Finishing detail review",
      "Project walkthrough",
      "Final handover",
    ],
    image: "/images/project-villas.png",
    imageAlt: "Completed luxury villa interior",
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-[#EAE4D9] px-5 py-12 text-[#38342F] sm:px-8 sm:py-16 lg:px-14 lg:py-20">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8 max-w-[570px] sm:mb-11">

          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-7 bg-[#A18B70]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A18B70]">
              Our Working Process
            </p>
          </div>

          <h2 className="font-serif text-[27px] font-medium leading-[1.18] tracking-[-0.02em] sm:text-[36px]">
            Five Steps to Your
            <span className="block text-[#A18B70]">
              Dream Space.
            </span>
          </h2>

          <p className="mt-3 max-w-[470px] text-[11px] leading-[1.8] text-[#71695F] sm:text-[12px]">
            From the first conversation to the final handover, each
            stage is carefully planned to make your design journey
            clear, organised and meaningful.
          </p>

        </div>

        {/* Steps */}
        <div className="border-t border-[#CFC4B5]">

          {steps.map((step, index) => (
            <article
              key={step.number}
              className="grid grid-cols-1 gap-5 border-b border-[#CFC4B5] py-7 sm:py-9 lg:grid-cols-[0.65fr_1.1fr_1fr] lg:items-center lg:gap-10 lg:py-10"
            >

              {/* Step Number & Label */}
              <div className="flex items-center justify-between lg:block">

                <div>
                  <span className="font-serif text-[34px] leading-none text-[#A18B70] sm:text-[42px]">
                    {step.number}
                  </span>

                  <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#8D7962]">
                    {step.label}
                  </p>
                </div>

                <span className="text-[9px] text-[#8D7962] lg:mt-5 lg:block">
                  STEP {step.number} / 05
                </span>

              </div>

              {/* Content */}
              <div>

                <h3 className="max-w-[380px] font-serif text-[21px] font-medium leading-[1.2] tracking-[-0.015em] sm:text-[25px]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-[440px] text-[10px] leading-[1.85] text-[#71695F] sm:text-[11px]">
                  {step.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2">
                  {step.details.map((detail) => (
                    <div
                      key={detail}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-[5px] h-1 w-1 shrink-0 bg-[#A18B70]" />

                      <span className="text-[9px] leading-[1.6] text-[#625B53] sm:text-[10px]">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Image */}
              <div className="relative h-[175px] overflow-hidden bg-[#DED5C8] sm:h-[230px] lg:h-[190px]">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />

                <div className="absolute bottom-3 left-3 border border-white/40 bg-[#302B26]/60 px-3 py-1.5">
                  <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-white">
                    {step.label}
                  </span>
                </div>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

