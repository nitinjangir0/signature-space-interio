
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#5A3E2B] text-[#F7F4EA]"
    >
      {/* BACKGROUND IMAGE */}
      <Image
        src="/images/projects-hero.png"
        alt="Luxury interior by Signature Space Interio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* IMAGE OVERLAYS */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

      {/* INNER BORDER */}
      <div className="pointer-events-none absolute inset-3 z-20 border border-[#F7F4EA]/40 md:inset-5" />

      {/* MAIN CONTENT */}
      <div className="relative z-30 flex min-h-[100svh] flex-col justify-between px-7 pb-7 pt-28 sm:px-12 sm:pb-9 sm:pt-32 md:px-16 lg:px-24">

        {/* TOP BRAND */}
        <div className="flex items-start justify-between">
          <div>
            <p className="font-serif text-2xl tracking-[0.02em] sm:text-3xl md:text-4xl">
              SIGNATURE SPACE
            </p>

            <p className="mt-1 text-[8px] uppercase tracking-[0.28em] text-white/75 sm:text-[9px]">
              Interior Design Studio
            </p>
          </div>

          <span className="hidden pt-2 text-[10px] uppercase tracking-[0.22em] text-white/80 sm:block">
            Jaipur · India
          </span>
        </div>

        {/* HERO HEADING */}
        <div className="my-auto flex flex-col justify-center py-10 sm:py-12">

          <p className="mb-4 text-[9px] font-medium uppercase tracking-[0.32em] text-[#D5851F] sm:mb-5 sm:text-[10px]">
            MATERIAL <span className="px-1 text-white/60">·</span>
            MEANING <span className="px-1 text-white/60">·</span>
            MOOD
          </p>

          <h1
            id="hero-title"
            className="max-w-5xl font-serif text-[clamp(3.3rem,8.5vw,8rem)] font-normal uppercase leading-[0.92] tracking-[-0.055em]"
          >
            <span className="block">Signature</span>
            <span className="mt-1 block text-right sm:mt-2">
              Space
            </span>
          </h1>

          <p className="mt-5 max-w-[340px] text-[11px] leading-[1.8] text-white/85 sm:mt-6 sm:max-w-md sm:text-[13px]">
            Thoughtfully designed interiors that bring together
            beauty, comfort and functionality to make every space
            meaningful.
          </p>
        </div>

        {/* DESCRIPTION AND CTA */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/30 pt-5 sm:pt-6 md:flex-row md:items-end">

          <div className="max-w-md">
            <p className="mb-2 text-[9px] uppercase tracking-[0.22em] text-[#D5851F]">
              Thoughtful Spaces. Timeless Living.
            </p>

            <p className="text-[11px] leading-[1.8] text-white/85 sm:text-[12px]">
              Creating interiors that reflect your personality
              and make everyday living more meaningful.
            </p>
          </div>

          <Link
            href="/contact"
            className="group flex w-fit items-center gap-8 border-b border-white/70 pb-2 text-[10px] font-medium uppercase tracking-[0.18em] transition hover:border-[#D5851F] hover:text-[#D5851F]"
          >
            Get in touch

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

        {/* STATS - SINGLE HORIZONTAL LINE */}
        <div className="mt-5 border-t border-white/30 pt-5 sm:mt-6 sm:pt-6">

          <div className="grid grid-cols-4 divide-x divide-white/30">

            <div className="px-1 text-center sm:px-3 md:text-left">
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl">
                50+
              </h3>
              <p className="mt-1 text-[6px] uppercase tracking-[0.08em] text-white/75 sm:text-[9px] sm:tracking-[0.13em]">
                Projects
              </p>
            </div>

            <div className="px-1 text-center sm:px-3 md:text-left">
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl">
                10+
              </h3>
              <p className="mt-1 text-[6px] uppercase tracking-[0.08em] text-white/75 sm:text-[9px] sm:tracking-[0.13em]">
                Experience
              </p>
            </div>

            <div className="px-1 text-center sm:px-3 md:text-left">
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl">
                98%
              </h3>
              <p className="mt-1 text-[6px] uppercase tracking-[0.08em] text-white/75 sm:text-[9px] sm:tracking-[0.13em]">
                Satisfaction
              </p>
            </div>

            <div className="px-1 text-center sm:px-3 md:text-left">
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl">
                50+
              </h3>
              <p className="mt-1 text-[6px] uppercase tracking-[0.08em] text-white/75 sm:text-[9px] sm:tracking-[0.13em]">
                Designs
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/917340369704"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Signature Space Interio on WhatsApp"
        className="fixed bottom-5 right-5 z-[100] flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#87A96B] text-white shadow-xl transition hover:scale-110 hover:bg-[#5A3E2B] sm:h-14 sm:w-14"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.248-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 2C6.478 2 2 6.477 2 12c0 1.766.463 3.424 1.272 4.86L2 22l5.285-1.255A9.96 9.96 0 0 0 12.004 22C17.53 22 22 17.523 22 12S17.53 2 12.004 2m0 18.182a8.18 8.18 0 0 1-4.173-1.143l-.299-.177-3.136.745.746-3.059-.195-.314A8.16 8.16 0 1 1 12.004 20.182" />
        </svg>
      </a>
    </section>
  );
}
