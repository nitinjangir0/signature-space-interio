
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
    <section className="bg-[#F4F1EA] px-5 py-12 text-[#38342F] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* SECTION INTRODUCTION */}
        <div className="grid gap-5 md:grid-cols-[1fr_0.9fr] md:items-end md:gap-12">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[10px] font-medium uppercase tracking-[0.19em] text-[#A18B70]">
                The Way We Work
              </p>
            </div>

            <h2 className="max-w-[430px] font-serif text-[28px] font-medium leading-[1.18] tracking-tight sm:text-[35px] lg:text-[40px]">
              A Thoughtful Journey,
              <span className="block text-[#A18B70]">
                Every Step of the Way.
              </span>
            </h2>
          </div>

          <div className="max-w-[490px] md:justify-self-end">
            <p className="text-[12px] leading-[1.85] text-[#71695F] sm:text-[13px]">
              Great interiors are not created in a single moment. They
              evolve through understanding, planning, creativity and
              careful execution. Our process keeps every stage clear,
              considered and focused on your vision.
            </p>

            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#38342F]"
            >
              Discuss Your Project

              <ArrowUpRight
                size={15}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

        </div>

        {/* PROCESS STAGES */}
        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-7 sm:gap-y-8 lg:mt-12 lg:grid-cols-4 lg:gap-x-8">

          {processPoints.map((point) => (
            <div
              key={point.number}
              className="group border-t border-[#DED5C8] py-5 sm:py-6"
            >

              <div className="mb-4 flex items-center justify-between sm:mb-5">
                <span className="font-serif text-[20px] leading-none text-[#A18B70] transition-colors duration-300 group-hover:text-[#38342F] sm:text-[26px]">
                  {point.number}
                </span>

                <span className="h-px w-6 bg-[#C9BDAE] transition-all duration-300 group-hover:w-10 group-hover:bg-[#A18B70] sm:w-8" />
              </div>

              <h3 className="text-[13px] font-semibold tracking-tight text-[#38342F] sm:text-[16px]">
                {point.title}
              </h3>

              <p className="mt-2 text-[10px] leading-[1.7] text-[#71695F] sm:max-w-[280px] sm:text-[12px] sm:leading-[1.8]">
                {point.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
