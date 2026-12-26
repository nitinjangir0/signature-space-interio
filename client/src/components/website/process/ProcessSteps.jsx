
import Image from "next/image";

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
    <section className="bg-[#EAE4D9] px-5 py-12 text-[#38342F] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-8 max-w-[570px] sm:mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-[#A18B70]" />

            <p className="text-[10px] font-medium uppercase tracking-[0.19em] text-[#A18B70]">
              Our Working Process
            </p>
          </div>

          <h2 className="font-serif text-[28px] font-medium leading-[1.18] tracking-tight sm:text-[36px] lg:text-[40px]">
            Five Steps to Your
            <span className="block text-[#A18B70]">
              Dream Space.
            </span>
          </h2>

          <p className="mt-3 max-w-[470px] text-[12px] leading-[1.8] text-[#71695F] sm:text-[13px]">
            From the first conversation to the final handover, each
            stage is carefully planned to make your design journey
            clear, organised and meaningful.
          </p>
        </div>

        {/* PROCESS GRID */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 border-t border-[#CFC4B5] pt-5 sm:gap-x-7 sm:gap-y-9 lg:grid-cols-1 lg:gap-0 lg:border-t-0 lg:pt-0">

          {steps.map((step) => (
            <article
              key={step.number}
              className="min-w-0 lg:grid lg:grid-cols-[0.55fr_1.15fr_0.9fr] lg:items-center lg:gap-10 lg:border-t lg:border-[#CFC4B5] lg:py-9"
            >

              {/* STEP NUMBER */}
              <div className="mb-3 flex items-center justify-between lg:mb-0 lg:block">
                <div>
                  <span className="font-serif text-[20px] leading-none text-[#A18B70] sm:text-[26px]">
                    {step.number}
                  </span>

                  <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-[#8D7962] sm:text-[9px]">
                    {step.label}
                  </p>
                </div>

                <span className="text-[8px] text-[#8D7962] lg:mt-4 lg:block lg:text-[9px]">
                  {step.number} / 05
                </span>
              </div>

              {/* STEP IMAGE */}
              <div className="relative mb-3 aspect-[4/3] overflow-hidden bg-[#DED5C8] lg:order-3 lg:mb-0 lg:aspect-auto lg:h-[190px]">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 50vw, 30vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />

                <div className="absolute bottom-2 left-2 bg-[#302B26]/65 px-2 py-1 sm:bottom-3 sm:left-3 sm:px-3">
                  <span className="text-[8px] font-medium uppercase tracking-[0.12em] text-white">
                    {step.label}
                  </span>
                </div>
              </div>

              {/* STEP CONTENT */}
              <div className="lg:order-2">
                <h3 className="font-serif text-[15px] font-medium leading-[1.25] tracking-tight sm:text-[19px] lg:text-[24px]">
                  {step.title}
                </h3>

                <p className="mt-2 text-[10px] leading-[1.7] text-[#71695F] sm:text-[11px] sm:leading-[1.8] lg:mt-3 lg:max-w-[440px] lg:text-[12px]">
                  {step.description}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-3 lg:mt-4">
                  {step.details.map((detail) => (
                    <div
                      key={detail}
                      className="flex items-start gap-1.5"
                    >
                      <span className="mt-[5px] h-1 w-1 shrink-0 bg-[#A18B70]" />

                      <span className="text-[9px] leading-[1.5] text-[#625B53] sm:text-[10px]">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
