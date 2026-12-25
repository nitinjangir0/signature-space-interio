
import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="overflow-hidden bg-[#F4F1EA] px-5 pb-14 pt-28 text-[#38342F] sm:px-8 sm:pb-16 sm:pt-32 lg:px-14 lg:pb-20 lg:pt-36">

      <div className="mx-auto grid max-w-[1250px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="max-w-[540px]">

          <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#A18B70] sm:text-xs">
            About Signature Space Interio
          </p>

          <h1 className="mt-5 text-[38px] font-medium leading-[1.12] tracking-[-1.8px] sm:text-5xl lg:text-[62px]">
            Spaces Designed
            <br />
            <span className="text-[#A18B70]">
              Around You.
            </span>
          </h1>

          <p className="mt-6 max-w-[460px] text-sm leading-7 text-[#71695F] sm:text-base">
            We create thoughtful interiors that bring together
            timeless aesthetics, everyday functionality and
            personal expression.
          </p>

          <p className="mt-4 max-w-[440px] text-sm leading-7 text-[#71695F]">
            From welcoming homes to refined commercial spaces,
            our approach begins with understanding the people
            who will experience them.
          </p>

          {/* CTA */}
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#38342F] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#A18B70]"
          >
            Let's Talk About Your Space
            <span aria-hidden="true">↗</span>
          </Link>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mt-3 lg:mt-0">

          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] sm:rounded-[26px]">

            <Image
              src="/images/project-residential.png"
              alt="Elegant residential interior designed by Signature Space Interio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition duration-700 hover:scale-[1.03]"
            />

          </div>

          {/* IMAGE LABEL */}
          <div className="absolute -bottom-5 left-4 rounded-xl border border-[#DED5C8] bg-[#F4F1EA] px-5 py-3 shadow-sm sm:left-8 sm:px-7">

            <p className="text-[9px] font-medium uppercase tracking-[2px] text-[#A18B70]">
              Our Approach
            </p>

            <p className="mt-1 text-sm font-medium text-[#38342F]">
              Thoughtful. Timeless. Personal.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
