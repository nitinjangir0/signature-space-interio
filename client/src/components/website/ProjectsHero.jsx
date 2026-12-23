
import Image from "next/image";

export default function ProjectsHero() {
  return (
    <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-[#38342F] px-5 pb-6 pt-24 text-white sm:min-h-[62vh] sm:px-8 sm:pb-10 sm:pt-28 lg:min-h-[68vh] lg:px-14 lg:pb-14">

      {/* Background Image */}
      <Image
        src="/images/projects-hero.png"
        alt="Luxury modern interior by Signature Space Interio"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />

      {/* Transparent Dark Overlay */}
      <div className="absolute inset-0 z-[1] bg-black/30" />

      {/* Left Side Gradient */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/35 via-black/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        <div className="mb-3 flex items-center gap-3 sm:mb-5">
          <span className="h-px w-7 bg-white/70 sm:w-9" />

          <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-white/90 sm:text-[10px]">
            Our Portfolio
          </p>
        </div>

        <h1 className="max-w-2xl font-serif text-[36px] font-normal leading-[1.12] tracking-[-0.02em] sm:text-5xl md:text-6xl lg:text-[64px]">
          Spaces Designed
          <br />
          to <span className="italic text-white/90">Inspire.</span>
        </h1>

        <div className="mt-4 flex flex-col gap-3 border-t border-white/30 pt-3 sm:mt-7 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:pt-5">

          <p className="max-w-sm text-[11px] leading-5 text-white/90 sm:text-xs sm:leading-7">
            Discover thoughtfully designed interiors where
            aesthetics, functionality and individuality come together.
          </p>

          <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-white/85 sm:text-[9px]">
            Design <span className="mx-1.5">·</span>
            Detail <span className="mx-1.5">·</span>
            Experience
          </p>

        </div>
      </div>
    </section>
  );
}
