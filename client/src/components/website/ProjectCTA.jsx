import Link from "next/link";

export default function ProjectCTA() {
  return (
    <section className="relative overflow-hidden bg-[#38342F] px-5 py-14 text-[#F4F1EA] sm:px-8 sm:py-16 lg:px-14 lg:py-20">

      {/* SUBTLE BACKGROUND DETAIL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/[0.06] sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-9 lg:flex-row lg:items-end lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">

            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#A18B70] sm:text-[10px]">
                Start Something Meaningful
              </p>
            </div>

            <h2 className="font-serif text-[32px] leading-[1.15] tracking-tight sm:text-4xl lg:text-[48px]">
              Have a space in mind?
              <br />

              <span className="italic text-[#DED5C8]">
                Let's design it together.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-[11px] leading-6 text-white/60 sm:text-xs sm:leading-7">
              Whether it's a new home, a renovation or a commercial space,
              let's turn your ideas into thoughtfully designed interiors.
            </p>

          </div>

          {/* RIGHT CTA */}
          <div className="flex flex-col items-start gap-4 lg:items-end lg:pb-1">

            <Link
              href="/contact"
              className="group inline-flex items-center gap-7 border border-[#DED5C8]/40 px-5 py-3.5 text-[9px] font-medium uppercase tracking-[0.16em] transition-all duration-300 hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#38342F] sm:px-6 sm:py-4"
            >
              Discuss Your Project

              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            <p className="text-[8px] uppercase tracking-[0.17em] text-white/40">
              Let's create something timeless.
            </p>

          </div>

        </div>

        {/* BOTTOM DIVIDER */}
        <div className="mt-12 border-t border-white/15 pt-5 sm:mt-16">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-white/40 sm:text-[9px]">
              Signature Space Interio
            </p>

            <p className="text-[8px] uppercase tracking-[0.16em] text-white/40 sm:text-[9px]">
              Design With Purpose · Create With Meaning
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}