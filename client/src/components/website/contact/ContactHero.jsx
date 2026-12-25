
import Image from "next/image";
import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#38342F] px-4 pb-9 pt-28 text-[#F4F1EA] sm:px-7 sm:pb-12 sm:pt-32 lg:px-12 lg:pb-14">
      <div className="mx-auto grid max-w-7xl items-center gap-6 sm:gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12">
        {/* Content */}
        <div className="relative z-10">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#C0A98C] sm:text-[10px]">
            Get In Touch
          </span>

          <h1 className="mt-3 max-w-xl font-serif text-[32px] leading-[1.15] sm:text-4xl lg:text-[48px]">
            Let's create a space
            <span className="block text-[#C0A98C]">
              that feels like you.
            </span>
          </h1>

          <p className="mt-3 max-w-md text-[12px] leading-[1.7] text-[#F4F1EA]/75 sm:text-[13px]">
            Have a home, villa or commercial space in mind? We'd love to
            understand your vision and help bring it to life.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="#contact-form"
              className="inline-flex min-h-10 items-center justify-center gap-3 border border-[#C0A98C] bg-[#C0A98C] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#38342F] shadow-[0_4px_0_#8D7459] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_2px_0_#8D7459] sm:text-[11px]"
            >
              Send An Enquiry
              <span className="text-sm">↗</span>
            </Link>

            <span className="text-[10px] text-[#F4F1EA]/65 sm:text-xs">
              Thoughtful spaces. Meaningful living.
            </span>
          </div>
        </div>

        {/* Image */}
        <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
          <div className="absolute inset-0 translate-x-2 translate-y-2 border border-[#C0A98C]/50" />

          <div className="relative aspect-[5/4] overflow-hidden border border-white/20">
            <Image
              src="/images/project-residential.png"
              alt="Elegant residential interior by Signature Space Interio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#38342F]/35 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

