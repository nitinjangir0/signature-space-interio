
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="overflow-hidden bg-[#F4F1EA] px-5 pb-14 pt-28 text-[#38342F] sm:px-8 sm:pb-16 sm:pt-32 lg:px-14 lg:pb-20 lg:pt-36">
      <div className="mx-auto grid max-w-[1250px] items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="max-w-[540px]">
          <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#A18B70] sm:text-xs">
            What We Do
          </p>

          <h1 className="mt-4 text-[34px] font-medium leading-[1.12] tracking-[-1.2px] sm:text-5xl lg:mt-5 lg:text-[60px]">
            Spaces Shaped
            <br />
            <span className="text-[#A18B70]">
              Around Your Vision.
            </span>
          </h1>

          <p className="mt-5 max-w-[460px] text-[13px] leading-[1.8] text-[#71695F] sm:text-[15px]">
            Thoughtfully designed interiors that bring together
            creativity, functionality and timeless aesthetics.
          </p>

          <p className="mt-3 max-w-[440px] text-[13px] leading-[1.8] text-[#71695F] sm:text-sm">
            From residential spaces and luxury villas to
            commercial interiors, we create environments
            designed around your lifestyle and requirements.
          </p>

          {/* CTA */}
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-3 border border-[#38342F] bg-[#38342F] px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[1.4px] text-white transition-colors duration-300 hover:border-[#A18B70] hover:bg-[#A18B70]"
          >
            Discuss Your Project
            <ArrowUpRight size={15} strokeWidth={1.7} />
          </Link>

          {/* SERVICE HIGHLIGHTS */}
          <div className="mt-9 grid max-w-[430px] grid-cols-3 gap-3 border-t border-[#DED5C8] pt-5 sm:mt-10 sm:gap-5 sm:pt-6">
            <div>
              <p className="text-[12px] font-semibold sm:text-sm">
                Residential
              </p>
              <p className="mt-1 text-[10px] text-[#71695F] sm:text-[11px]">
                Personal Living
              </p>
            </div>

            <div>
              <p className="text-[12px] font-semibold sm:text-sm">
                Commercial
              </p>
              <p className="mt-1 text-[10px] text-[#71695F] sm:text-[11px]">
                Workspaces
              </p>
            </div>

            <div>
              <p className="text-[12px] font-semibold sm:text-sm">
                3D Design
              </p>
              <p className="mt-1 text-[10px] text-[#71695F] sm:text-[11px]">
                Visualisation
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mt-1 pb-5 lg:mt-0 lg:pb-0">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/4.2]">
            <Image
              src="/images/project-villas.png"
              alt="Luxury interior design by Signature Space Interio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>

          {/* IMAGE LABEL */}
          <div className="absolute -bottom-0 left-3 border-l-2 border-[#A18B70] bg-[#F4F1EA] px-4 py-3 sm:left-6 sm:px-5 sm:py-3.5">
            <p className="text-[9px] font-semibold uppercase tracking-[1.7px] text-[#A18B70] sm:text-[10px]">
              Signature Space Interio
            </p>

            <p className="mt-1 text-[12px] font-medium text-[#38342F] sm:text-sm">
              Designed With Purpose.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
