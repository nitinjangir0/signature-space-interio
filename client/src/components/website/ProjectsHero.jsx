
import Image from "next/image";

export default function ProjectsHero() {
  return (
    <section className="relative flex min-h-[480px] items-end overflow-hidden bg-[#38342F] px-5 pb-8 pt-28 text-white sm:min-h-[540px] sm:px-8 sm:pb-11 lg:min-h-[620px] lg:px-14 lg:pb-14">
      {/* Background Image */}
      <Image
        src="/images/projects-hero.png"
        alt="Luxury modern interior by Signature Space Interio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1250px]">
        <div className="mb-4 flex items-center gap-3 sm:mb-5">
          <span className="h-px w-8 bg-[#DED5C8]" />

          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-white/90 sm:text-[11px]">
            Our Portfolio
          </p>
        </div>

        <h1 className="max-w-[700px] text-[38px] font-medium leading-[1.1] tracking-[-1.4px] sm:text-5xl md:text-6xl lg:text-[68px]">
          Spaces Designed
          <br />
          <span className="text-white/85">to Inspire.</span>
        </h1>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/30 pt-4 sm:mt-7 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pt-5">
          <p className="max-w-[420px] text-[12px] leading-[1.8] text-white/85 sm:text-sm">
            Discover thoughtfully designed interiors where
            aesthetics, functionality and individuality come together.
          </p>

          <p className="text-[9px] font-medium uppercase tracking-[1.8px] text-white/80 sm:text-[10px]">
            Design <span className="mx-2 text-[#DED5C8]">/</span>
            Detail <span className="mx-2 text-[#DED5C8]">/</span>
            Experience
          </p>
        </div>
      </div>
    </section>
  );
}
