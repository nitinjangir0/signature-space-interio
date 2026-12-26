
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCTA() {
  return (
    <section className="bg-[#38342F] px-5 py-12 text-[#F4F1EA] sm:px-8 sm:py-16 lg:px-14 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">

          {/* CONTENT */}
          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A18B70]">
              Start Something Meaningful
            </p>

            <h2 className="font-serif text-[30px] leading-[1.2] tracking-tight sm:text-[38px] lg:text-[48px]">
              Have a space in mind?
              <span className="mt-1 block text-[#DED5C8]">
                Let&apos;s design it together.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-[12px] leading-[1.8] text-white/60 sm:text-[13px]">
              Whether it&apos;s a new home, a renovation or a commercial
              space, let&apos;s turn your ideas into thoughtfully designed
              interiors.
            </p>
          </div>

          {/* ACTION */}
          <div className="flex flex-col items-start gap-3 lg:items-end lg:pb-1">
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] items-center gap-8 border border-[#DED5C8]/50 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F4F1EA] transition-all duration-300 hover:bg-[#F4F1EA] hover:text-[#38342F] sm:min-h-[52px] sm:px-6"
            >
              Discuss Your Project

              <ArrowUpRight
                size={17}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <p className="text-[9px] uppercase tracking-[0.14em] text-white/40">
              Let&apos;s create something timeless.
            </p>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="mt-10 border-t border-white/15 pt-5 sm:mt-14 sm:pt-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-[9px] font-medium uppercase tracking-[0.17em] text-white/50">
              Signature Space Interio
            </p>

            <p className="text-[9px] uppercase tracking-[0.13em] text-white/40">
              Design With Purpose
              <span className="mx-2 text-[#A18B70]">·</span>
              Create With Meaning
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
