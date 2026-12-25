
import Image from "next/image";
import Link from "next/link";

export default function MeetDesigner() {
  return (
    <section className="overflow-hidden bg-[#F4F1EA] px-5 py-14 text-[#38342F] sm:px-8 sm:py-20 lg:px-14 lg:py-24">

      <div className="mx-auto grid max-w-[1100px] items-center gap-10 lg:grid-cols-2 lg:gap-20">

        {/* DESIGNER IMAGE */}
        <div className="relative mx-auto w-full max-w-[420px]">

          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#DED5C8] sm:rounded-[26px]">

            <Image
              src="/images/rahul%20ji.jpeg"
              alt="Rahul Jangir - Interior Designer and Creative Director"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover object-center"
            />

          </div>

          {/* IMAGE CAPTION */}
          <div className="absolute -bottom-4 right-3 rounded-xl bg-[#38342F] px-5 py-3.5 text-white shadow-lg sm:-right-4 sm:px-7">

            <p className="text-sm font-medium">
              Rahul Jangir
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[1.5px] text-[#C0A98C]">
              Creative Director
            </p>

          </div>

        </div>

        {/* DESIGNER CONTENT */}
        <div className="pt-3 lg:pt-0">

          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#A18B70] sm:text-xs">
            Meet The Designer
          </p>

          <h2 className="mt-4 text-[30px] font-medium leading-[1.2] tracking-[-0.8px] sm:text-4xl lg:text-[46px]">
            A Personal Touch
            <br />
            <span className="text-[#A18B70]">
              Behind Every Space.
            </span>
          </h2>

          <div className="mt-6 h-[2px] w-12 bg-[#A18B70]" />

          <h3 className="mt-7 text-lg font-semibold tracking-[-0.3px]">
            Rahul Jangir (RJ)
          </h3>

          <p className="mt-1 text-[10px] font-medium uppercase tracking-[1.5px] text-[#A18B70]">
            Interior Designer & Creative Director
          </p>

          <p className="mt-6 text-[13px] leading-7 text-[#71695F] sm:text-sm sm:leading-7">
            At Signature Space Interio, Rahul Jangir brings a
            thoughtful approach to interior design, focusing on
            understanding each client's needs and translating
            their ideas into meaningful spaces.
          </p>

          <p className="mt-4 text-[13px] leading-7 text-[#71695F] sm:text-sm sm:leading-7">
            His design philosophy centres on the relationship
            between aesthetics, functionality and the finer
            details that make a space feel complete.
          </p>

          <p className="mt-4 text-[13px] leading-7 text-[#71695F] sm:text-sm sm:leading-7">
            The goal is simple: to create spaces that feel
            personal, comfortable and timeless.
          </p>

          {/* CONTACT LINK */}
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 border-b border-[#A18B70] pb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#38342F] transition-colors hover:text-[#A18B70]"
          >
            Connect With Us
            <span aria-hidden="true">↗</span>
          </Link>

        </div>

      </div>

    </section>
  );
}

