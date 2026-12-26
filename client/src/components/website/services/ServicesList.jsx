
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Residential Interiors",
    description:
      "Beautifully planned homes designed around your lifestyle and comfort.",
  },
  {
    number: "02",
    title: "Commercial Interiors",
    description:
      "Functional and inspiring spaces for modern businesses and workplaces.",
  },
  {
    number: "03",
    title: "Space Planning",
    description:
      "Smart layouts that make every corner practical and purposeful.",
  },
  {
    number: "04",
    title: "3D Visualization",
    description:
      "Realistic previews of your space before the execution begins.",
  },
  {
    number: "05",
    title: "Luxury Villa Interiors",
    description:
      "Refined interiors with thoughtful details and timeless aesthetics.",
  },
  {
    number: "06",
    title: "Modular Kitchen & Bedroom",
    description:
      "Well-organized, elegant spaces designed for everyday living.",
  },
];

export default function ServicesList({ variant = "home" }) {
  const isHome = variant === "home";
  const visibleServices = isHome ? services.slice(0, 4) : services;

  return (
    <section
      className={`bg-[#F4F1EA] px-5 text-[#38342F] sm:px-8 lg:px-14 ${
        isHome ? "py-10 sm:py-12" : "py-10 sm:py-14 lg:py-16"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-px w-7 bg-[#A18B70]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A18B70]">
                {isHome ? "What We Do" : "Our Services"}
              </p>
            </div>

            <h2 className="font-serif text-[28px] leading-[1.15] tracking-tight sm:text-[34px] lg:text-[40px]">
              {isHome ? (
                <>
                  Designing spaces,
                  <span className="text-[#A18B70]"> beautifully.</span>
                </>
              ) : (
                <>
                  Thoughtful Design.
                  <span className="text-[#A18B70]">
                    {" "}Meaningful Spaces.
                  </span>
                </>
              )}
            </h2>

            <p className="mt-3 max-w-lg text-[12px] leading-[1.8] text-[#71695F] sm:text-[13px]">
              From the first idea to the smallest detail, we bring clarity,
              creativity and purpose to every space.
            </p>
          </div>

          <p className="hidden shrink-0 pb-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#A18B70] lg:block">
            01 — 06 / Our Expertise
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-0 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-7">
          {visibleServices.map((service) => (
            <Link
              href="/contact"
              key={service.number}
              className="group relative flex min-w-0 flex-col border-t border-[#CFC3B3] py-4 transition-colors duration-300 hover:border-[#A18B70] sm:py-5 lg:py-6"
            >
              {/* NUMBER AND ARROW */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.12em] text-[#A18B70] tabular-nums">
                  {service.number}
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#A18B70] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>

              {/* SERVICE TITLE */}
              <h3 className="mt-4 max-w-[220px] font-serif text-[16px] leading-[1.3] text-[#38342F] transition-colors duration-300 group-hover:text-[#A18B70] sm:mt-5 sm:text-[19px] lg:text-[21px]">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-2 max-w-[260px] text-[11px] leading-[1.75] text-[#71695F] sm:mt-2.5 sm:text-[12px]">
                {service.description}
              </p>

              {/* BOTTOM LINE */}
              <span className="mt-4 h-px w-7 bg-[#A18B70]/60 transition-all duration-300 group-hover:w-12 sm:mt-5" />
            </Link>
          ))}
        </div>

        {/* HOME PAGE LINK */}
        {isHome && (
          <div className="mt-5 flex items-center justify-between border-t border-[#DED5C8] pt-4 sm:mt-6">
            <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#A18B70] sm:text-[10px]">
              Designed around the way you live.
            </p>

            <Link
              href="/services"
              className="group inline-flex items-center gap-2 border-b border-[#38342F] pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#38342F] transition-colors hover:border-[#A18B70] hover:text-[#A18B70] sm:text-[11px]"
            >
              Explore All
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
