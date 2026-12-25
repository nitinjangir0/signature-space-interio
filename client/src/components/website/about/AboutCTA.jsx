
import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="bg-[#F4F1EA] px-5 py-14 text-[#38342F] sm:px-8 sm:py-20 lg:px-14 lg:py-24">

      <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[20px] bg-[#E8E1D5] px-6 py-12 text-center sm:rounded-[26px] sm:px-12 sm:py-16 lg:py-20">

        {/* EYEBROW */}
        <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#A18B70] sm:text-xs">
          Let's Create Something Meaningful
        </p>

        {/* HEADING */}
        <h2 className="mx-auto mt-5 max-w-[650px] text-[30px] font-medium leading-[1.2] tracking-[-0.8px] sm:text-4xl lg:text-[46px]">
          Have a Space in Mind?
          <br />
          <span className="text-[#A18B70]">
            Let's Design It Together.
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-5 max-w-[460px] text-[13px] leading-7 text-[#71695F] sm:text-sm sm:leading-7">
          Every great space begins with an idea. Tell us about
          your vision and let's take the first step towards
          creating something meaningful together.
        </p>

        {/* CTA BUTTON */}
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#38342F] px-8 py-3.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#A18B70] sm:px-9"
        >
          Get In Touch
          <span aria-hidden="true">↗</span>
        </Link>

      </div>

    </section>
  );
}
