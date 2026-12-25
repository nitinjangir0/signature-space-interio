
import Link from "next/link";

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
      className={`bg-[#F4F1EA] px-4 text-[#38342F] sm:px-7 lg:px-12 ${isHome ? "py-10 sm:py-12" : "py-10 sm:py-14 lg:py-16"
        }`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-6 max-w-xl sm:mb-8">
          <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#A18B70] sm:text-[10px]">
            {isHome ? "What We Do" : "Our Services"}
          </span>

          <h2 className="mt-2 font-serif text-[26px] leading-[1.2] sm:text-3xl lg:text-4xl">
            {isHome ? (
              <>
                Designing spaces,
                <span className="text-[#A18B70]"> beautifully.</span>
              </>
            ) : (
              <>
                Thoughtful Design.
                <span className="text-[#A18B70]"> Meaningful Spaces.</span>
              </>
            )}
          </h2>

          <p className="mt-2 max-w-md text-[12px] leading-[1.65] text-[#71695F] sm:text-[13px]">
            From the first idea to the smallest detail, we bring clarity,
            creativity and purpose to every space.
          </p>
        </div>
        {/* Services Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <Link
              href="/contact"
              key={service.number}
              className="group flex min-h-[155px] flex-col border border-[#BFAF9B] bg-[#FAF8F3] p-3 transition-all duration-300 hover:border-[#A18B70] hover:bg-white sm:min-h-[165px] sm:p-4 lg:min-h-[175px] lg:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full border border-[#A18B70] bg-[#DED5C8] px-1.5 text-[10px] font-bold leading-none tracking-normal tabular-nums text-[#38342F]">
                  {service.number}
                </span>

                <span className="text-sm text-[#A18B70] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </div>

              <h3 className="mt-3 font-serif text-[15px] font-medium leading-[1.35] text-[#38342F] sm:mt-4 sm:text-lg lg:text-xl">
                {service.title}
              </h3>

              <p className="mt-2 text-[11px] leading-[1.6] text-[#5F574E] sm:text-xs sm:leading-[1.7]">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Home Page Link */}
        {isHome && (
          <Link
            href="/services"
            className="mt-5 inline-flex border-b border-[#38342F] pb-1 text-[9px] font-medium uppercase tracking-[0.15em] transition-colors hover:text-[#A18B70] sm:text-[10px]"
          >
            Explore All Services ↗
          </Link>
        )}
      </div>
    </section>
  );
}
