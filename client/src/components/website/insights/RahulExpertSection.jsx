
import Image from "next/image";
import Link from "next/link";

export default function RahulExpertSection() {
  return (
    <section className="bg-[#F4F1EA] px-4 py-9 text-[#38342F] sm:px-8 sm:py-11 lg:px-14 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* Rahul's Image */}
          <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/4.2] overflow-hidden border border-[#DED5C8] bg-[#DED5C8]">
              <Image
                src="/images/rahul%20ji.jpeg"
                alt="Rahul Jangir - Signature Space Interio"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute -bottom-3 right-3 border border-[#DED5C8] bg-[#F4F1EA] px-4 py-2.5 shadow-[0_3px_0_#DED5C8] sm:right-5">
              <p className="text-[19px] font-semibold leading-none text-[#A18B70]">
                5+
              </p>
              <p className="mt-1 text-[7px] font-semibold uppercase tracking-[0.13em] text-[#71695F]">
                Years of Experience
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="pt-3 lg:pt-0">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-px w-7 bg-[#A18B70]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#A18B70] sm:text-[10px]">
                Meet the Designer
              </span>
            </div>

            <h2 className="font-serif text-[27px] font-medium leading-[1.2] sm:text-[34px] lg:text-[42px]">
              Rahul Jangir
            </h2>

            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#A18B70] sm:text-[10px]">
              Founder · Signature Space Interio
            </p>

            <p className="mt-4 max-w-xl text-[11px] leading-[1.8] text-[#71695F] sm:text-xs sm:leading-[1.85]">
              With over 5 years of experience in the interior design industry,
              Rahul Jangir brings thoughtful ideas and a practical approach
              to creating beautiful and functional spaces.
            </p>

            <p className="mt-3 max-w-xl text-[11px] leading-[1.8] text-[#71695F] sm:text-xs sm:leading-[1.85]">
              At Signature Space Interio, every space is approached with
              attention to layout, materials, detailing and everyday comfort.
              The goal is to create interiors that feel personal, balanced
              and timeless.
            </p>

            {/* Expertise */}
            <div className="mt-5 border-y border-[#DED5C8] py-3.5">
              <p className="mb-2.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-[#A18B70]">
                Design Focus
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Interior Design",
                  "Space Planning",
                  "3D Visualisation",
                  "Material Selection",
                ].map((item) => (
                  <span
                    key={item}
                    className="border border-[#DED5C8] bg-[#FAF8F3] px-2.5 py-1.5 text-[8px] font-medium text-[#38342F] sm:text-[9px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="group inline-flex min-h-9 items-center gap-3 bg-[#A18B70] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_3px_0_#76634E] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_2px_0_#76634E] active:translate-y-1 active:shadow-none"
              >
                Know More
                <span className="text-sm transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <span className="text-[8px] font-medium uppercase tracking-[0.1em] text-[#71695F]">
                Thoughtful Design · Meaningful Spaces
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
