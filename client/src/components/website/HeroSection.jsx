
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#5A3E2B] text-[#F7F4EA]"

    >
      {/* FULL SCREEN BACKGROUND IMAGE */}
      <Image
        src="/images/projects-hero.png"
        alt="Luxury interior by Signature Space Interio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

      {/* FULL IMAGE BORDER */}
      <div className="pointer-events-none absolute inset-3 z-20 border border-[#F7F4EA]/40 md:inset-5" />

      {/* MAIN CONTENT */}
      <div className="relative z-30 flex min-h-[100svh] flex-col justify-between px-7 pb-8 pt-28 sm:px-12 sm:pb-10 sm:pt-32 md:px-16 lg:px-24">

        {/* TOP LABEL */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-serif text-xl tracking-wide md:text-2xl">
              SIGNATURE SPACE
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-white/75">
              Interior Design Studio
            </p>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.25em] text-white/80 sm:block">
            Jaipur · India
          </span>
        </div>

        {/* MAIN HEADING */}
        <div className="my-auto py-8 sm:py-10">
          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.2rem,9vw,9rem)] font-normal uppercase leading-[0.9] tracking-[-0.055em]"
          >
            <span className="block">Material.</span>

            <span className="mt-3 block text-right italic md:mt-5">
              Meaning.
            </span>

            <span className="mt-3 block text-right md:mt-5">
              Mood.
            </span>
          </h1>
        </div>

        {/* BOTTOM DESCRIPTION AND CTA */}
        <div className="flex flex-col justify-between gap-6 border-t border-white/30 pt-6 md:flex-row md:items-end">

          <div className="max-w-md">
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#D5851F]">
              Thoughtful Spaces. Timeless Living.
            </p>

            <p className="text-sm leading-7 text-white/90 md:text-base">
              We create thoughtfully designed interiors
              that bring together beauty, comfort and
              functionality to make every space meaningful.
            </p>
          </div>

          <Link
            href="/contact"
            className="group flex w-fit items-center gap-10 border-b border-white/70 pb-3 text-xs font-medium uppercase tracking-[0.2em] transition hover:border-[#D5851F] hover:text-[#D5851F]"
          >
            Get in touch

            <span className="text-xl transition-transform group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

        {/* STATS */}
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-white/30 pt-5 sm:mt-7 sm:grid-cols-4 sm:gap-8">

          <div>
            <h3 className="font-serif text-3xl md:text-4xl">
              50+
            </h3>
            <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-white/75 sm:text-[11px]">
              Projects Designed
            </p>
          </div>

          <div>
            <h3 className="font-serif text-3xl md:text-4xl">
              10+
            </h3>
            <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-white/75 sm:text-[11px]">
              Years Experience
            </p>
          </div>

          <div>
            <h3 className="font-serif text-3xl md:text-4xl">
              98%
            </h3>
            <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-white/75 sm:text-[11px]">
              Client Satisfaction
            </p>
          </div>

          <div>
            <h3 className="font-serif text-3xl md:text-4xl">
              50+
            </h3>
            <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-white/75 sm:text-[11px]">
              Design Projects
            </p>
          </div>

        </div>
      </div>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/917340369704"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Signature Space Interio on WhatsApp"
        className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#87A96B] text-white shadow-xl transition hover:scale-110 hover:bg-[#5A3E2B]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.248-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 2C6.478 2 2 6.477 2 12c0 1.766.463 3.424 1.272 4.86L2 22l5.285-1.255A9.96 9.96 0 0 0 12.004 22C17.53 22 22 17.523 22 12S17.53 2 12.004 2m0 18.182a8.18 8.18 0 0 1-4.173-1.143l-.299-.177-3.136.745.746-3.059-.195-.314A8.16 8.16 0 1 1 12.004 20.182" />
        </svg>
      </a>
    </section>
  );
}
