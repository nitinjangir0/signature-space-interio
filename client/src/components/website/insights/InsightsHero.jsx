
import Image from "next/image";
import Link from "next/link";

export default function InsightsHero() {
  return (
    <section className="relative isolate flex min-h-[370px] items-center overflow-hidden bg-[#38342F] px-5 pb-10 pt-24 text-[#F4F1EA] sm:min-h-[420px] sm:px-8 sm:pb-12 sm:pt-28 lg:min-h-[490px] lg:px-14 lg:pb-16">

      {/* Background Image */}
      <Image
        src="/images/projects-hero.png"
        alt="Interior design inspiration by Signature Space Interio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-0 bg-[#29251F]/55" />
      <div className="absolute inset-0 -z-0 bg-gradient-to-r from-[#29251F]/85 via-[#29251F]/50 to-[#29251F]/10" />
      <div className="absolute inset-0 -z-0 bg-gradient-to-t from-[#29251F]/55 via-transparent to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-[590px]">

          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-px w-7 bg-[#A18B70]" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#DED5C8] sm:text-[10px]">
              The Signature Journal
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[30px] font-medium leading-[1.17] tracking-normal sm:text-[40px] lg:text-[54px]">
            Ideas That Inspire.
            <span className="block text-[#C0A98C]">
              Spaces That Connect.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-[390px] text-[11px] leading-[1.75] text-[#F4F1EA]/85 sm:mt-4 sm:text-xs sm:leading-[1.8] lg:text-[13px]">
            Discover thoughtful design ideas, practical tips and timeless
            inspiration to create spaces that reflect your lifestyle.
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7">

            <Link
              href="#latest-insights"
              className="group inline-flex min-h-10 items-center justify-center gap-3 bg-[#A18B70] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_3px_0_#76634E] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_2px_0_#76634E] active:translate-y-1 active:shadow-none sm:px-5"
            >
              Explore Insights
              <span className="text-sm transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <span className="text-[8px] font-medium uppercase tracking-[0.13em] text-[#F4F1EA]/70 sm:text-[9px]">
              Design <span className="mx-1 text-[#A18B70]">/</span>
              Ideas <span className="mx-1 text-[#A18B70]">/</span>
              Inspiration
            </span>

          </div>
        </div>
      </div>

      {/* Subtle Inner Border */}
      <div className="pointer-events-none absolute inset-2 z-20 border border-white/15 sm:inset-3" />

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-16 bg-[#A18B70] sm:w-24" />

    </section>
  );
}
