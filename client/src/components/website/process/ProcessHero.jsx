
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProcessHero() {
  return (
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-[#38342F] px-5 pb-10 pt-28 text-[#F4F1EA] sm:min-h-[500px] sm:px-8 sm:pb-12 lg:min-h-[560px] lg:px-14 lg:pb-16">

      {/* BACKGROUND IMAGE */}
      <Image
        src="/images/projects-hero.png"
        alt="Signature Space Interio design and execution process"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* IMAGE OVERLAY */}
      <div className="absolute inset-0 bg-[#211E1A]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#211E1A]/85 via-[#211E1A]/25 to-[#211E1A]/20" />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-[680px]">

          {/* EYEBROW */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-[#C0A98C]" />

            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D5C3AA]">
              Our Process
            </p>
          </div>

          {/* HEADING */}
          <h1 className="max-w-[620px] font-serif text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[44px] lg:text-[58px] lg:leading-[1.1]">
            From Vision to Reality.
            <span className="mt-1 block text-[#D5C3AA]">
              Designed with Purpose.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-4 max-w-[440px] text-[12px] leading-[1.8] text-white/75 sm:mt-5 sm:text-[13px]">
            Every space begins with an idea. Through thoughtful planning,
            creative design and precise execution, we turn your vision
            into a space that feels truly yours.
          </p>

          {/* CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-7">
            <Link
              href="/contact"
              className="group inline-flex min-h-11 items-center gap-5 bg-[#C0A98C] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#302B26] transition-colors duration-300 hover:bg-[#D5C3AA]"
            >
              Start Your Project

              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-white/65 sm:text-[10px]">
              Thoughtful <span className="mx-1 text-[#C0A98C]">·</span>
              Personal <span className="mx-1 text-[#C0A98C]">·</span>
              Timeless
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
