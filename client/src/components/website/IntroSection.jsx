
import Image from "next/image";
import Link from "next/link";

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="bg-[#F4F1EA] px-0 pt-0 pb-9 text-[#38342F] sm:px-8 sm:pb-12 lg:px-14 lg:pb-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">

        {/* LEFT IMAGE - FULL WIDTH ON MOBILE */}
        <div className="relative w-full max-w-none md:max-w-none md:px-0">
          <div className="group relative aspect-[5/4] w-full overflow-hidden bg-[#DED5C8] sm:aspect-[4/3] md:aspect-[4/4.5]">
            <Image
              src="/images/project-residential.png"
              alt="Interior design by Signature Space Interio"
              fill
              priority={false}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>

          {/* IMAGE LABEL */}
          <span className="absolute -bottom-3 right-3 bg-[#A18B70] px-3 py-2 text-[8px] tracking-[0.18em] text-white sm:right-5 sm:px-4 sm:text-[9px]">
            SIGNATURE SPACE INTERIO
          </span>
        </div>

        {/* RIGHT CONTENT */}
        <div className="px-5 pt-2 sm:px-0 md:py-3 lg:py-5">

          {/* EYEBROW */}
          <div className="mb-3 flex items-center gap-3 sm:mb-4">
            <span className="h-px w-7 bg-[#A18B70]" />

            <p className="text-[9px] font-medium uppercase tracking-[0.23em] text-[#A18B70] sm:text-[10px]">
              Our Philosophy
            </p>
          </div>

          {/* HEADING */}
          <h2
            id="intro-heading"
            className="max-w-xl font-serif text-[30px] leading-[1.15] tracking-tight sm:text-4xl lg:text-[42px]"
          >
            Spaces that feel
            <span className="block italic text-[#A18B70]">
              personal, timeless
            </span>
            and meaningful.
          </h2>

          {/* DIVIDER */}
          <div className="my-4 h-px w-12 bg-[#A18B70] sm:my-5" />

          {/* DESCRIPTION */}
          <p className="max-w-lg text-[11px] leading-[1.9] text-[#71695F] sm:text-xs sm:leading-7">
            We believe great interiors are more than beautiful spaces.
            They reflect the people who live in them. Through thoughtful
            planning, refined materials and purposeful details, we create
            spaces that feel natural, balanced and personal.
          </p>

          {/* CTA */}
          <div className="mt-6 sm:mt-7">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-4 border-b border-[#38342F] pb-2 text-[9px] font-medium uppercase tracking-[0.17em] transition-colors duration-300 hover:border-[#A18B70] hover:text-[#A18B70] sm:text-[10px]"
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
