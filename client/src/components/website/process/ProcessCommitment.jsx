
const commitments = [
  {
    number: "01",
    title: "Personalised Approach",
    description:
      "Every design is shaped around your lifestyle, preferences and the unique needs of your space.",
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "We carefully consider materials, finishes, layouts and small details that bring the design together.",
  },
  {
    number: "03",
    title: "Clear Communication",
    description:
      "We keep you informed throughout the journey, helping you understand the design and project progress.",
  },
  {
    number: "04",
    title: "Quality-Focused Execution",
    description:
      "We value thoughtful coordination and careful workmanship to bring the approved design to life.",
  },
];

export default function ProcessCommitment() {
  return (
    <section className="bg-[#302B26] px-5 py-12 text-[#F4F1EA] sm:px-8 sm:py-16 lg:px-14 lg:py-[76px]">

      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

        {/* Left Introduction */}
        <div className="lg:sticky lg:top-24 lg:self-start">

          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-7 bg-[#C0A98C]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C0A98C]">
              Our Commitment
            </p>
          </div>

          <h2 className="max-w-[430px] font-serif text-[28px] font-medium leading-[1.18] tracking-[-0.02em] sm:text-[36px] lg:text-[40px]">
            More Than Design.
            <span className="mt-1 block text-[#C0A98C]">
              A Commitment to Quality.
            </span>
          </h2>

          <p className="mt-4 max-w-[390px] text-[11px] leading-[1.85] text-[#C5BBB0] sm:text-[12px]">
            A well-designed space is built on more than aesthetics.
            It requires understanding, thoughtful decisions and
            attention throughout the journey. We bring these values
            into every project we undertake.
          </p>

          <div className="mt-6 border-l border-[#C0A98C] pl-4">
            <p className="font-serif text-[15px] leading-[1.5] text-[#E4D6C4] sm:text-[17px]">
              "Thoughtful spaces begin with thoughtful decisions."
            </p>
          </div>

        </div>

        {/* Right Commitment List */}
        <div className="border-t border-[#66594D]">

          {commitments.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-[35px_1fr] gap-3 border-b border-[#66594D] py-5 sm:grid-cols-[45px_1fr] sm:gap-5 sm:py-6"
            >

              {/* Number */}
              <span className="pt-0.5 font-serif text-[19px] text-[#C0A98C] sm:text-[22px]">
                {item.number}
              </span>

              {/* Content */}
              <div>
                <h3 className="text-[13px] font-semibold text-[#F4F1EA] sm:text-[15px]">
                  {item.title}
                </h3>

                <p className="mt-1.5 max-w-[440px] text-[10px] leading-[1.8] text-[#C5BBB0] sm:text-[11px]">
                  {item.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
