
import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-[#DED5C8] px-4 py-10 text-[#38342F] sm:px-7 sm:py-12 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative">
          {/* 3D Back Layer */}
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-[#A18B70] bg-[#C9BBA8]" />

          {/* CTA Card */}
          <div className="relative overflow-hidden border border-[#C9BBA8] bg-[#F4F1EA] px-5 py-8 shadow-[0_8px_20px_rgba(56,52,47,0.08)] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            {/* Decorative Circle */}
            <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full border border-[#A18B70]/30 sm:h-56 sm:w-56" />
            <div className="pointer-events-none absolute -right-6 -top-10 h-28 w-28 rounded-full border border-[#A18B70]/20 sm:h-40 sm:w-40" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A18B70] sm:text-[10px]">
                  Your Next Chapter Starts Here
                </span>

                <h2 className="mt-2 font-serif text-[27px] leading-[1.2] sm:text-3xl lg:text-[40px]">
                  Ready to transform
                  <span className="block text-[#A18B70]">
                    your space?
                  </span>
                </h2>

                <p className="mt-3 max-w-lg text-[11px] leading-[1.7] text-[#5F574E] sm:text-[13px]">
                  Let's discuss your ideas and create a space that reflects
                  your lifestyle, personality and vision.
                </p>
              </div>

              <Link
                href="/contact#contact-form"
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-3 border border-[#38342F] bg-[#38342F] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F4F1EA] shadow-[0_4px_0_#A18B70] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#A18B70] active:translate-y-1 active:shadow-none sm:text-[11px]"
              >
                Start Your Project
                <span className="text-sm">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
