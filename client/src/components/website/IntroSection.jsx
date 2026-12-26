
import Image from "next/image";
import Link from "next/link";

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="bg-[#F4F1EA] px-0 pb-10 pt-0 text-[#38342F] sm:px-8 sm:pb-14 lg:px-14 lg:pb-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-16">

        {/* IMAGE */}
        <div className="relative w-full">
          <div className="group relative aspect-[5/4] w-full overflow-hidden bg-[#DED5C8] sm:aspect-[4/3] md:aspect-[4/4.5]">
            <Image
              src="/images/project-residential.png"
              alt="Interior design by Signature Space Interio"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
          </div>

          {/* IMAGE LABEL */}
          <div className="absolute bottom-0 right-0 bg-[#38342F] px-3 py-2.5 sm:px-5 sm:py-3">
            <p className="text-[8px] font-medium tracking-[0.16em] text-[#F4F1EA] sm:text-[9px]">
              SIGNATURE SPACE INTERIO
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="px-5 sm:px-0 md:py-3 lg:py-5">

          {/* EYEBROW */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-[#A18B70]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A18B70] sm:text-[10px]">
              Our Philosophy
            </p>
          </div>

          {/* HEADING */}
          <h2
            id="intro-heading"
            className="max-w-lg font-serif text-[27px] font-normal leading-[1.2] tracking-[-0.025em] sm:text-[34px] lg:text-[39px]"
          >
            Spaces that feel
            <span className="block text-[#A18B70]">
              personal, timeless
            </span>
            and meaningful.
          </h2>

          {/* DIVIDER */}
          <div className="my-4 h-px w-10 bg-[#A18B70] sm:my-5" />

          {/* DESCRIPTION */}
          <p className="max-w-[440px] text-[11px] leading-[1.85] text-[#71695F] sm:text-[12px] sm:leading-[1.9]">
            We believe great interiors are more than beautiful spaces.
            They reflect the people who live in them. Through thoughtful
            planning, refined materials and purposeful details, we create
            spaces that feel natural, balanced and personal.
          </p>

          {/* CTA */}
          <div className="mt-5 sm:mt-6">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-3 border-b border-[#A18B70] pb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#38342F] transition-colors duration-300 hover:text-[#A18B70] sm:text-[10px]"
            >
              Explore Our Work

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
