
import Image from "next/image";
import Link from "next/link";

export default function ServicesHero() {
  return (
    <section className="overflow-hidden bg-[#F4F1EA] px-5 pb-14 pt-28 text-[#38342F] sm:px-8 sm:pb-16 sm:pt-32 lg:px-14 lg:pb-20 lg:pt-36">

      <div className="mx-auto grid max-w-[1250px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="max-w-[540px]">

          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#A18B70] sm:text-xs">
            What We Do
          </p>

          <h1 className="mt-5 text-[38px] font-medium leading-[1.12] tracking-[-1.5px] sm:text-5xl lg:text-[62px]">
            Spaces Shaped
            <br />
            <span className="text-[#A18B70]">
              Around Your Vision.
            </span>
          </h1>

          <p className="mt-6 max-w-[460px] text-sm leading-7 text-[#71695F] sm:text-base">
            Thoughtfully designed interiors that bring together
            creativity, functionality and timeless aesthetics.
          </p>

          <p className="mt-4 max-w-[440px] text-sm leading-7 text-[#71695F]">
            From residential spaces and luxury villas to
            commercial interiors, we create environments
            designed around your lifestyle and requirements.
          </p>

          {/* CTA */}
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#38342F] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#A18B70]"
          >
            Discuss Your Project
            <span aria-hidden="true">↗</span>
          </Link>

          {/* SERVICE HIGHLIGHTS */}
          <div className="mt-10 grid max-w-[430px] grid-cols-2 gap-x-5 gap-y-5 border-t border-[#DED5C8] pt-6 sm:grid-cols-3">

            <div>
              <p className="text-sm font-semibold">Residential</p>
              <p className="mt-1 text-[11px] text-[#71695F]">
                Personal Living
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold">Commercial</p>
              <p className="mt-1 text-[11px] text-[#71695F]">
                Workspaces
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold">3D Design</p>
              <p className="mt-1 text-[11px] text-[#71695F]">
                Visualisation
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mt-2 lg:mt-0">

          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] sm:rounded-[26px]">

            <Image
              src="/images/project-villas.png"
              alt="Luxury interior design by Signature Space Interio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition duration-700 hover:scale-[1.03]"
            />

          </div>

          {/* IMAGE LABEL */}
          <div className="absolute -bottom-5 left-4 rounded-xl border border-[#DED5C8] bg-[#F4F1EA] px-5 py-3 shadow-sm sm:left-8 sm:px-7">

            <p className="text-[9px] font-medium uppercase tracking-[2px] text-[#A18B70]">
              Signature Space Interio
            </p>

            <p className="mt-1 text-sm font-medium text-[#38342F]">
              Designed With Purpose.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
