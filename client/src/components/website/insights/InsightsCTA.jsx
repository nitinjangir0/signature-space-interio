
import Link from "next/link";

export default function InsightsCTA() {
  return (
    <section className="bg-[#DED5C8] px-4 py-8 text-[#38342F] sm:px-8 sm:py-10 lg:px-14 lg:py-12">
      <div className="mx-auto max-w-7xl">

        {/* CTA Card */}
        <div className="relative overflow-hidden border border-[#C9BBA8] bg-[#F4F1EA] px-4 py-8 text-center shadow-[0_3px_0_#A18B70] sm:px-8 sm:py-10 lg:px-12 lg:py-12">

          {/* Subtle Background Accent */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1 bg-[#A18B70]" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-2xl">

            {/* Eyebrow */}
            <div className="mb-3 flex items-center justify-center gap-2.5">
              <span className="h-px w-6 bg-[#A18B70]" />
              <span className="text-[8px] font-semibold uppercase tracking-[0.15em] text-[#A18B70] sm:text-[9px]">
                Let's Create Together
              </span>
              <span className="h-px w-6 bg-[#A18B70]" />
            </div>

            {/* Heading */}
            <h2 className="font-serif text-[25px] font-medium leading-[1.2] sm:text-[34px] lg:text-[42px]">
              Have a Space in Mind?
              <span className="mt-1 block text-[#A18B70]">
                Let's Design It Together.
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-3 max-w-lg text-[10px] leading-[1.75] text-[#71695F] sm:mt-4 sm:text-xs sm:leading-[1.8]">
              Every beautiful space begins with an idea. Share your vision
              with us and let's turn it into a thoughtfully designed reality.
            </p>

            {/* CTA Button */}
            <div className="mt-5 flex justify-center sm:mt-6">
              <Link
                href="/contact"
                className="group inline-flex min-h-10 items-center justify-center gap-3 bg-[#38342F] px-5 py-2.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-[#F4F1EA] shadow-[0_3px_0_#A18B70] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_2px_0_#A18B70] active:translate-y-1 active:shadow-none sm:px-6 sm:text-[9px]"
              >
                Start Your Project
                <span className="text-sm transition-transform duration-200 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            </div>

            {/* Bottom Label */}
            <p className="mt-4 text-[7px] font-medium uppercase tracking-[0.13em] text-[#A18B70] sm:mt-5 sm:text-[8px]">
              Thoughtful Design
              <span className="mx-1.5">·</span>
              Meaningful Living
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
