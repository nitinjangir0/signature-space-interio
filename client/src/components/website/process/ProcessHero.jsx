
import Image from "next/image";
import Link from "next/link";

export default function ProcessHero() {
  return (
    <section className="relative flex min-h-[420px] items-end overflow-hidden bg-[#38342F] px-5 pb-10 pt-28 text-[#F4F1EA] sm:min-h-[480px] sm:px-8 sm:pb-12 lg:min-h-[540px] lg:px-14 lg:pb-16">

      {/* Background Image */}
      <Image
        src="/images/projects-hero.png"
        alt="Signature Space Interio design and execution process"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[#211E1A]/55" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#211E1A]/85 via-[#211E1A]/20 to-[#211E1A]/20" />

      {/* Inner Border */}
      <div className="pointer-events-none absolute inset-3 border border-white/25 sm:inset-4 lg:inset-5" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        <div className="max-w-[680px]">

          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C0A98C]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D5C3AA] sm:text-[10px]">
              Our Process
            </p>
          </div>

          {/* Heading */}
          <h1 className="max-w-[620px] font-serif text-[34px] font-medium leading-[1.12] tracking-[-0.025em] sm:text-[46px] sm:leading-[1.1] lg:text-[60px]">
            From Vision to Reality.
            <span className="mt-1 block text-[#D5C3AA]">
              Designed with Purpose.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[460px] text-[11px] leading-[1.8] text-white/80 sm:mt-5 sm:text-[13px]">
            Every space begins with an idea. Through thoughtful planning,
            creative design and precise execution, we turn your vision
            into a space that feels truly yours.
          </p>

          {/* CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-5 sm:mt-7">

            <Link
              href="/contact"
              className="group inline-flex min-h-10 items-center gap-4 bg-[#C0A98C] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#302B26] transition-colors duration-300 hover:bg-[#D5C3AA] sm:text-[10px]"
            >
              Start Your Project

              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-white/70 sm:text-[10px]">
              Thoughtful · Personal · Timeless
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

