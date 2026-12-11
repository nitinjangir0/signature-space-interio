"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[#eaf0f5] text-[#172b3a]"
    >

      <div className="relative min-h-[720px] pt-[86px] lg:pt-[92px]">
        <Image
          src="/images/interior%20by%20rj.jpg"
          alt="Luxury modern interior designed by Rahul Jangir RJ - Signature Space Interio Jaipur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* =====================================================
            LIGHT OVERLAY
        ====================================================== */}

        <div className="absolute inset-0 bg-[#dce8f0]/25" />

        {/* =====================================================
            LEFT READABILITY OVERLAY
        ====================================================== */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#edf4f8]/95 via-[#e8f0f5]/65 to-transparent" />

        {/* =====================================================
            RIGHT SOFT NAVY BLEND
        ====================================================== */}

        <div className="absolute inset-0 bg-gradient-to-l from-[#17384d]/15 via-transparent to-transparent" />

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}

        <div className="relative z-10 mx-auto flex min-h-[634px] max-w-[1400px] items-center px-5 py-12 sm:px-8 lg:px-12">
          <div className="w-full">

            {/* =================================================
                LEFT ALIGNED CONTENT
            ================================================== */}

            <div className="max-w-[820px] text-left">

              {/* =================================================
                  STUDIO NAME
              ================================================== */}

              <div className="mb-6 inline-flex items-center rounded-full border border-[#284b61]/25 bg-white/50 px-4 py-2 shadow-[0_8px_30px_rgba(20,50,70,0.08)] backdrop-blur-xl">

                <span className="mr-2 text-[#b28a4b]">
                  ✦
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#27485d] sm:text-xs">
                  Signature Space Interio
                </span>

              </div>

              {/* =================================================
                  MAIN HEADLINE
              ================================================== */}

              <h1
                id="hero-title"
                className="max-w-[820px] text-[42px] font-semibold leading-[1.02] tracking-[-2px] text-[#173247] sm:text-5xl md:text-6xl lg:text-[68px]"
              >
                Designing Your Vision,
                <br />

                <span className="text-[#a77b3f]">
                  Creating Your Sanctuary.
                </span>
              </h1>

              {/* =================================================
                  SUBTITLE
              ================================================== */}

              <p className="mt-6 max-w-[650px] text-xl font-light leading-snug text-[#294658] sm:text-2xl md:text-3xl">
                Transforming Spaces into Homes You&apos;ll Love
              </p>

              {/* =================================================
                  DESIGNER INFO
              ================================================== */}

              <div className="mt-8 flex items-center justify-start gap-3">

                {/* RJ CIRCLE */}

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#a77b3f]/40 bg-[#17384d]/95 text-sm font-bold text-white shadow-[0_8px_20px_rgba(23,56,77,0.2)]">
                  RJ
                </div>

                {/* DESIGNER DETAILS */}

                <div>
                  <p className="text-left text-sm font-bold text-[#1e394c]">
                    Rahul Jangir (RJ)
                  </p>

                  <p className="mt-1 text-left text-xs text-[#637786]">
                    Interior Designer & Creative Director
                  </p>
                </div>

              </div>

              {/* =================================================
                  SERVICE BADGE
              ================================================== */}

              <div className="mt-5 inline-flex rounded-full border border-[#496b7e]/25 bg-white/45 px-4 py-2 shadow-sm backdrop-blur-lg">

                <span className="text-[10px] font-bold uppercase tracking-[1.1px] text-[#35576b] sm:text-xs">
                  Architecture & Interior Design
                </span>

              </div>

              {/* =================================================
                  CTA BUTTONS
              ================================================== */}

              <div className="mt-8 flex flex-col justify-start gap-3 sm:flex-row">

                {/* VIEW PROJECTS */}

                <a
                  href="#projects"
                  className="group inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#17384d] bg-[#17384d]/95 px-7 text-xs font-bold uppercase tracking-[1px] text-white shadow-[0_10px_25px_rgba(23,56,77,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#102d40] sm:text-sm"
                >
                  <span>
                    View Projects
                  </span>

                  <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                {/* BOOK CONSULTATION */}

                <a
                  href="#contact"
                  className="group inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#284b61]/40 bg-white/50 px-7 text-xs font-bold uppercase tracking-[1px] text-[#27485d] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/75 sm:text-sm"
                >
                  <span>
                    Book Consultation
                  </span>

                  <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

              </div>

            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          STATS
      ========================================================== */}

      <div className="relative z-20 -mt-7 px-4 sm:px-8 lg:px-12">

        <div className="mx-auto grid max-w-[1180px] grid-cols-2 overflow-hidden rounded-2xl border border-white/80 bg-white/35 shadow-[0_15px_45px_rgba(30,55,70,0.15)] backdrop-blur-2xl md:grid-cols-4">

          <Stat
            number="2500+"
            label="Homes Transformed"
          />

          <Stat
            number="10+"
            label="Years Experience"
          />

          <Stat
            number="98%"
            label="Client Satisfaction"
          />

          <Stat
            number="50+"
            label="Design Projects"
          />

        </div>
      </div>

      {/* =========================================================
          TRUST BAR
      ========================================================== */}

      <div className="mt-7 border-t border-[#557486]/15 bg-white/20">

        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-4 text-center text-[11px] text-[#536977] sm:text-xs">

          <span>
            <strong className="mr-1 text-[#a77b3f]">
              ✦
            </strong>
            Premium Design
          </span>

          <span>
            <strong className="mr-1 text-[#a77b3f]">
              ✓
            </strong>
            Quality Standards
          </span>

          <span>
            <strong className="mr-1 text-[#a77b3f]">
              ◆
            </strong>
            Complete Project Management
          </span>

          <span>
            <strong className="mr-1 text-[#a77b3f]">
              RJ
            </strong>
            Rahul Jangir
          </span>

        </div>
      </div>

      {/* =========================================================
          WHATSAPP FLOATING BUTTON
      ========================================================== */}

      <a
        href="https://wa.me/917340369704"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Rahul Jangir on WhatsApp"
        className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 bg-[#17384d]/95 text-white shadow-[0_10px_30px_rgba(20,50,70,0.3)] backdrop-blur-md transition duration-300 hover:scale-110 hover:bg-[#102d40]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.248-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 2C6.478 2 2 6.477 2 12c0 1.766.463 3.424 1.272 4.86L2 22l5.285-1.255A9.96 9.96 0 0 0 12.004 22C17.53 22 22 17.523 22 12S17.53 2 12.004 2m0 18.182a8.18 8.18 0 0 1-4.173-1.143l-.299-.177-3.136.745.746-3.059-.195-.314A8.16 8.16 0 1 1 12.004 20.182" />
        </svg>
      </a>

    </section>
  );
}


/* =============================================================
   STAT COMPONENT
============================================================= */

function Stat({ number, label }) {
  return (
    <div
      className="
        border-b
        border-[#557486]/15
        px-3
        py-5
        text-center
        transition
        duration-300
        hover:bg-white/25
        sm:py-6
        md:border-b-0
        md:border-r
        md:last:border-r-0
      "
    >
      <div className="text-2xl font-semibold tracking-tight text-[#a77b3f] sm:text-3xl">
        {number}
      </div>

      <div className="mt-1 text-[9px] font-semibold uppercase tracking-[1px] text-[#536977] sm:text-[11px]">
        {label}
      </div>
    </div>
  );
}