
import Link from "next/link";

const processPoints = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your lifestyle, requirements, preferences and the purpose of your space.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We develop thoughtful concepts, layouts and 3D visualisations to bring your ideas into focus.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "With careful material selection, coordination and attention to detail, we bring the design to life.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We complete the project with quality checks and a final walkthrough to ensure every detail feels right.",
  },
];

export default function ProcessOverview() {
  return (
    <section className="bg-[#F4F1EA] px-5 py-12 text-[#38342F] sm:px-8 sm:py-16 lg:px-14 lg:py-[76px]">

      <div className="mx-auto max-w-7xl">

        {/* Section Introduction */}
        <div className="grid gap-7 md:grid-cols-[0.85fr_1.15fr] md:items-end md:gap-12">

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A18B70]">
                The Way We Work
              </p>
            </div>

            <h2 className="max-w-[380px] font-serif text-[27px] font-medium leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
              A Thoughtful Journey,
              <span className="block text-[#A18B70]">
                Every Step of the Way.
              </span>
            </h2>
          </div>

          <div className="max-w-[510px] md:justify-self-end">
            <p className="text-[11px] leading-[1.85] text-[#71695F] sm:text-[12px]">
              Great interiors are not created in a single moment. They
              evolve through understanding, planning, creativity and
              careful execution. Our process keeps every stage clear,
              considered and focused on your vision.
            </p>

            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 border-b border-[#A18B70] pb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#38342F] transition-colors hover:text-[#A18B70]"
            >
              Discuss Your Project
              <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>

        {/* Process Points */}
        <div className="mt-9 grid grid-cols-1 border-t border-[#DED5C8] sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">

          {processPoints.map((point, index) => (
            <div
              key={point.number}
              className={`group border-b border-[#DED5C8] py-5 sm:px-5 lg:border-b-0 lg:px-6 lg:py-6 ${
                index % 2 === 0 ? "sm:border-r" : ""
              } ${
                index === 0 || index === 2 ? "lg:pl-0" : ""
              } ${
                index === 3 ? "lg:pr-0" : "lg:border-r"
              }`}
            >

              <div className="mb-4 flex items-center justify-between">
                <span className="font-serif text-[25px] text-[#A18B70] transition-colors group-hover:text-[#38342F]">
                  {point.number}
                </span>

                <span className="h-px w-9 bg-[#DED5C8] transition-all duration-300 group-hover:w-14 group-hover:bg-[#A18B70]" />
              </div>

              <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#38342F] sm:text-[15px]">
                {point.title}
              </h3>

              <p className="mt-2 max-w-[260px] text-[10px] leading-[1.8] text-[#71695F] sm:text-[11px]">
                {point.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

