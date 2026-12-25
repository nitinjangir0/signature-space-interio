
import Link from "next/link";

export default function ServicesCTA() {
  return (
    <section className="bg-[#DED5C8] px-4 py-8 text-[#38342F] sm:px-7 sm:py-10 lg:px-12 lg:py-12">
      <div className="mx-auto max-w-7xl">
        {/* 3D CTA Card */}
        <div className="group relative mx-auto max-w-6xl">
          {/* Back Layer */}
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-[#A18B70]/50 bg-[#C9BBA8] sm:translate-x-2 sm:translate-y-2" />

          {/* Main Card */}
          <div className="relative overflow-hidden border border-[#BFAF9B] bg-gradient-to-br from-[#FAF8F3] via-[#F4F1EA] to-[#EAE3D8] px-5 py-6 shadow-[0_8px_24px_rgba(56,52,47,0.10)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_30px_rgba(56,52,47,0.16)] sm:px-8 sm:py-7 lg:px-10 lg:py-8">
            
            {/* Decorative Elements */}
            <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full border border-[#A18B70]/25 sm:h-52 sm:w-52" />

            <div className="pointer-events-none absolute -right-7 -top-10 h-28 w-28 rounded-full border border-[#A18B70]/20 sm:h-40 sm:w-40" />

            <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 bg-gradient-to-tl from-[#DED5C8]/50 to-transparent" />

            {/* Content */}
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8D7459] sm:text-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A18B70]" />
                  Let's Create Together
                </span>

                <h2 className="mt-2 font-serif text-[24px] leading-[1.2] text-[#38342F] sm:text-3xl lg:text-[34px]">
                  Have a space in mind?
                  <span className="mt-1 block text-[#A18B70]">
                    Let's design it together.
                  </span>
                </h2>

                <p className="mt-2 max-w-md text-[11px] leading-[1.65] text-[#62594F] sm:text-xs sm:leading-[1.7]">
                  Tell us about your vision. Let's turn your ideas into a
                  thoughtfully designed space.
                </p>
              </div>

              {/* CTA Button */}
              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex min-h-10 w-full items-center justify-center gap-3 border border-[#38342F] bg-[#38342F] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F4F1EA] shadow-[0_4px_0_#A18B70] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_2px_0_#A18B70] active:translate-y-1 active:shadow-none sm:w-auto sm:text-[11px]"
                >
                  Start Your Project
                  <span className="text-sm">↗</span>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
