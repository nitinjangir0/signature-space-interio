
const principles = [
  {
    number: "01",
    title: "Creative Design",
    description:
      "Every space begins with a thoughtful concept shaped around your lifestyle, preferences and vision.",
  },
  {
    number: "02",
    title: "Functional Living",
    description:
      "We balance aesthetics with practical layouts to make everyday living comfortable and effortless.",
  },
  {
    number: "03",
    title: "Material Selection",
    description:
      "Carefully considered materials, textures and finishes bring depth, warmth and character to every space.",
  },
  {
    number: "04",
    title: "Attention to Detail",
    description:
      "From overall planning to the smallest finishing touches, every detail contributes to a complete design.",
  },
];

export default function DesignPhilosophy() {
  return (
    <section className="bg-[#38342F] px-5 py-14 text-[#F4F1EA] sm:px-8 sm:py-20 lg:px-14 lg:py-24">

      <div className="mx-auto max-w-[1200px]">

        {/* SECTION HEADING */}
        <div className="max-w-[620px]">

          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#C0A98C] sm:text-xs">
            What Guides Us
          </p>

          <h2 className="mt-4 text-[30px] font-medium leading-[1.2] tracking-[-0.8px] sm:text-4xl lg:text-[46px]">
            Our Design
            <span className="text-[#C0A98C]"> Philosophy.</span>
          </h2>

          <p className="mt-5 max-w-[520px] text-[13px] leading-7 text-[#D0C8BC] sm:text-sm sm:leading-7">
            Great design is not just about appearance. It is
            about creating a meaningful connection between
            people and the spaces they experience every day.
          </p>

        </div>

        {/* PRINCIPLES GRID */}
        <div className="mt-10 grid gap-0 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">

          {principles.map((item) => (
            <div
              key={item.number}
              className="border-t border-[#756D62] px-1 py-7 sm:px-5 sm:py-8 lg:border-l lg:first:border-l-0 lg:px-6"
            >

              <p className="text-[11px] font-medium tracking-[2px] text-[#C0A98C]">
                {item.number}
              </p>

              <h3 className="mt-5 text-base font-medium tracking-[-0.2px] sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-3 text-[12px] leading-6 text-[#D0C8BC] sm:text-[13px]">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

