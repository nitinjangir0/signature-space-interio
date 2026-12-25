
const timeline = [
  {
    number: "01",
    title: "Consultation",
    description: "Understanding your space, lifestyle and requirements.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Creating layouts and a design direction for your space.",
  },
  {
    number: "03",
    title: "3D Visualisation",
    description: "Previewing the design, materials and overall look.",
  },
  {
    number: "04",
    title: "Execution",
    description: "Bringing the approved design to life with careful detailing.",
  },
  {
    number: "05",
    title: "Handover",
    description: "Reviewing the finished space and completing the project.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-[#F4F1EA] px-5 py-12 text-[#38342F] sm:px-8 sm:py-16 lg:px-14 lg:py-[76px]">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-9 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A18B70]">
                Project Journey
              </p>
            </div>

            <h2 className="font-serif text-[27px] font-medium leading-[1.18] tracking-[-0.02em] sm:text-[35px]">
              A Clear Path to
              <span className="text-[#A18B70]"> Completion.</span>
            </h2>
          </div>

          <p className="max-w-[350px] text-[10px] leading-[1.8] text-[#71695F] sm:text-[11px]">
            Every stage follows a thoughtful sequence, keeping your
            project organised from the initial conversation to the
            final handover.
          </p>

        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">

          <div className="relative grid grid-cols-5">

            {/* Connecting Line */}
            <div className="absolute left-[10%] right-[10%] top-[17px] h-px bg-[#DED5C8]" />

            {timeline.map((item) => (
              <div key={item.number} className="relative pr-5">

                <div className="relative z-10 flex h-[35px] w-[35px] items-center justify-center border border-[#A18B70] bg-[#F4F1EA] font-serif text-[11px] text-[#A18B70]">
                  {item.number}
                </div>

                <h3 className="mt-5 text-[13px] font-semibold text-[#38342F]">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-[190px] text-[10px] leading-[1.8] text-[#71695F]">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* Mobile & Tablet Timeline */}
        <div className="lg:hidden">

          <div className="relative space-y-0">

            {/* Vertical Connecting Line */}
            <div className="absolute bottom-7 left-[16px] top-5 w-px bg-[#DED5C8]" />

            {timeline.map((item, index) => (
              <div
                key={item.number}
                className={`relative flex gap-4 ${
                  index === timeline.length - 1 ? "pb-0" : "pb-6"
                }`}
              >

                {/* Number */}
                <div className="relative z-10 flex h-[33px] w-[33px] shrink-0 items-center justify-center border border-[#A18B70] bg-[#F4F1EA] font-serif text-[10px] text-[#A18B70]">
                  {item.number}
                </div>

                {/* Content */}
                <div className="pt-0.5">
                  <h3 className="text-[12px] font-semibold text-[#38342F] sm:text-[13px]">
                    {item.title}
                  </h3>

                  <p className="mt-1 max-w-[390px] text-[10px] leading-[1.75] text-[#71695F] sm:text-[11px]">
                    {item.description}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Bottom Note */}
        <div className="mt-8 border-t border-[#DED5C8] pt-4 sm:mt-10 sm:pt-5">
          <p className="text-[9px] leading-[1.7] text-[#8A8075] sm:text-[10px]">
            Each project is unique. The sequence and coordination of
            activities may vary depending on the scope and requirements
            of the space.
          </p>
        </div>

      </div>
    </section>
  );
}
