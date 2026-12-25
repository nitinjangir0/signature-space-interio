
export default function OurStory() {
  return (
    <section className="border-y border-[#DED5C8] bg-[#EDE8DE] px-5 py-14 text-[#38342F] sm:px-8 sm:py-16 lg:px-14 lg:py-20">

      <div className="mx-auto grid max-w-[1150px] items-start gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-14 lg:gap-20">

        {/* LEFT HEADING */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#A18B70] sm:text-xs">
            Our Story
          </p>

          <h2 className="mt-4 max-w-[380px] text-[30px] font-medium leading-[1.2] tracking-[-0.8px] sm:text-4xl lg:text-[46px]">
            More Than
            <br />
            <span className="text-[#A18B70]">
              Just Interiors.
            </span>
          </h2>

          <div className="mt-6 h-[2px] w-12 bg-[#A18B70]" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="max-w-[650px]">

          <p className="text-[15px] leading-[1.85] text-[#514B43] sm:text-base sm:leading-8">
            At Signature Space Interio, we believe a well-designed
            space should feel as good as it looks. It should reflect
            your personality, support your lifestyle and make
            everyday moments more meaningful.
          </p>

          <p className="mt-5 text-[13px] leading-7 text-[#71695F] sm:text-sm sm:leading-7">
            Our design approach brings together creative thinking,
            thoughtful space planning and careful material selection.
            Whether it is a home, apartment, villa or commercial
            space, we aim to create interiors that feel balanced,
            practical and timeless.
          </p>

          <p className="mt-4 text-[13px] leading-7 text-[#71695F] sm:text-sm sm:leading-7">
            Every project starts with listening, understanding your
            requirements and translating your vision into a
            thoughtfully designed space.
          </p>

          {/* DESIGN APPROACH */}
          <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#D4CABB] pt-6">

            <div>
              <p className="text-sm font-semibold text-[#38342F]">
                Personal Approach
              </p>
              <p className="mt-1 text-xs leading-5 text-[#71695F]">
                Designs shaped around your lifestyle.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#38342F]">
                Thoughtful Spaces
              </p>
              <p className="mt-1 text-xs leading-5 text-[#71695F]">
                A balance of beauty and functionality.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
