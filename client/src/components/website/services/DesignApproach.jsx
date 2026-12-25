
const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding your lifestyle, needs and vision for the space.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "Creating a design direction with thoughtful layouts and materials.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "Perfecting finishes, textures, details and functionality.",
  },
  {
    number: "04",
    title: "Create",
    description:
      "Bringing your approved design to life with quality execution.",
  },
];

export default function DesignApproach() {
  return (
    <section className="bg-[#38342F] px-4 py-10 text-[#F4F1EA] sm:px-7 sm:py-12 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-6 max-w-lg sm:mb-8">
          <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#C0A98C] sm:text-[10px]">
            Our Design Process
          </span>

          <h2 className="mt-2 font-serif text-[25px] leading-[1.2] sm:text-3xl lg:text-4xl">
            From vision to reality,
            <span className="text-[#C0A98C]"> with purpose.</span>
          </h2>

          <p className="mt-2 max-w-md text-[11px] leading-[1.65] text-[#F4F1EA]/75 sm:text-[13px]">
            A thoughtful process that transforms ideas into meaningful
            and beautifully designed spaces.
          </p>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group min-h-[135px] border border-white/20 bg-white/[0.04] p-3 transition-all duration-300 hover:border-[#C0A98C]/70 hover:bg-white/[0.08] sm:min-h-[155px] sm:p-4 lg:min-h-[165px] lg:p-5"
            >
              {/* Number */}
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-[#C0A98C]/70 bg-[#C0A98C]/15 px-1.5 text-[9px] font-semibold leading-none tracking-normal tabular-nums text-[#E4CBAA]">
                {step.number}
              </span>

              {/* Title */}
              <h3 className="mt-3 font-serif text-[16px] font-medium leading-[1.3] text-[#F4F1EA] transition-colors group-hover:text-[#C0A98C] sm:mt-4 sm:text-lg lg:text-xl">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-1.5 text-[10px] leading-[1.65] text-[#F4F1EA]/75 sm:text-xs sm:leading-[1.7]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
