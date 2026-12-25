
import Link from "next/link";

export default function ContactLocation() {
  return (
    <section className="bg-[#F4F1EA] px-4 py-9 text-[#38342F] sm:px-7 sm:py-11 lg:px-12 lg:py-14">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-6 max-w-lg sm:mb-7">
          <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#A18B70] sm:text-[10px]">
            Find Our Studio
          </span>

          <h2 className="mt-2 font-serif text-[25px] leading-[1.2] sm:text-3xl lg:text-[36px]">
            Let's meet and{" "}
            <span className="text-[#A18B70]">create something.</span>
          </h2>

          <p className="mt-2 text-[11px] leading-[1.65] text-[#5F574E] sm:text-[12px]">
            We'd love to connect with you and discuss your upcoming project.
          </p>
        </div>

        {/* Location Layout */}
        <div className="grid items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-7">
          {/* Combined Studio Card */}
          <div className="flex flex-col justify-between gap-5 border border-[#BFAF9B] bg-[#FAF8F3] p-4 shadow-[0_4px_0_#DED5C8] sm:p-5 lg:p-6">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A18B70]">
                01 / Our Studio
              </span>

              <h3 className="mt-2 font-serif text-[21px] leading-tight sm:text-2xl">
                Signature Space Interio
              </h3>

              <div className="mt-3 flex items-center gap-2 text-[11px] text-[#5F574E] sm:text-xs">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DED5C8]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                Jaipur, Rajasthan, India
              </div>
            </div>

            {/* Appointment Info */}
            <div className="border-t border-[#DED5C8] pt-4">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C9BBA8] bg-[#F4F1EA]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-4 w-4"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                </span>

                <div>
                  <h4 className="font-serif text-[15px] sm:text-base">
                    Visit By Appointment
                  </h4>

                  <p className="mt-1 text-[10px] leading-[1.6] text-[#71695F] sm:text-[11px]">
                    Connect with us before your visit to arrange a studio
                    meeting.
                  </p>
                </div>
              </div>
            </div>

            {/* Visit CTA */}
            <div className="border-t border-[#DED5C8] pt-4">
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#A18B70]">
                Plan Your Visit
              </span>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-[190px] text-[11px] leading-[1.5] text-[#5F574E]">
                  Let's discuss your ideas together.
                </p>

                <Link
                  href="/contact#contact-form"
                  className="inline-flex shrink-0 items-center gap-2 bg-[#38342F] px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#F4F1EA] shadow-[0_3px_0_#A18B70] transition-all hover:translate-y-0.5 hover:shadow-[0_2px_0_#A18B70] active:translate-y-1 active:shadow-none"
                >
                  Contact Us
                  <span className="text-xs">↗</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative min-h-[240px] overflow-hidden border border-[#BFAF9B] bg-[#DED5C8] shadow-[0_4px_0_#C9BBA8] sm:min-h-[300px] lg:min-h-[340px]">
            <iframe
              title="Signature Space Interio location in Jaipur"
              src="https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[25%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
