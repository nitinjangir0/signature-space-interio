
import Link from "next/link";

export default function ProcessCTA() {
  return (
    <section className="bg-[#EAE4D9] px-5 py-12 text-[#38342F] sm:px-8 sm:py-16 lg:px-14 lg:py-[68px]">

      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden border border-[#CFC4B5] bg-[#F4F1EA] px-5 py-9 text-center sm:px-10 sm:py-12 lg:px-16 lg:py-14">

          {/* Decorative Lines */}
          <div className="pointer-events-none absolute left-0 top-0 h-px w-1/3 bg-[#A18B70]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-px w-1/3 bg-[#A18B70]" />

          {/* Content */}
          <div className="relative mx-auto max-w-[650px]">

            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A18B70]">
                Let's Begin
              </p>

              <span className="h-px w-7 bg-[#A18B70]" />
            </div>

            <h2 className="font-serif text-[27px] font-medium leading-[1.2] tracking-[-0.02em] sm:text-[37px] lg:text-[42px]">
              Ready to Create Your
              <span className="block text-[#A18B70]">
                Dream Space?
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-[450px] text-[10px] leading-[1.8] text-[#71695F] sm:mt-4 sm:text-[12px]">
              Every beautiful space starts with an idea. Let's
              discuss your vision and take the first step towards
              creating something meaningful.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">

              <Link
                href="/contact"
                className="group inline-flex min-h-10 items-center gap-4 bg-[#38342F] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#F4F1EA] transition-colors duration-300 hover:bg-[#51483E] sm:text-[10px]"
              >
                Discuss Your Project

                <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/projects"
                className="inline-flex min-h-10 items-center border border-[#CFC4B5] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#38342F] transition-colors duration-300 hover:border-[#A18B70] hover:bg-[#EAE4D9] sm:text-[10px]"
              >
                Explore Projects
              </Link>

            </div>

            <p className="mt-5 text-[8px] font-medium uppercase tracking-[0.16em] text-[#A18B70]">
              Thoughtful Design · Meaningful Spaces
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
