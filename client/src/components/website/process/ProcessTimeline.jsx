
const timeline = [
  {
    number: "01",
    title: "First Conversation",
    description:
      "We connect with you to understand your vision, lifestyle, expectations and the purpose of your space.",
    duration: "Initial Discussion",
  },
  {
    number: "02",
    title: "Design Development",
    description:
      "Our team develops the design concept, space layouts and material direction according to your requirements.",
    duration: "Planning & Design",
  },
  {
    number: "03",
    title: "Design Approval",
    description:
      "You review the proposed designs and 3D visualisations. We refine the details before moving ahead.",
    duration: "Review & Finalisation",
  },
  {
    number: "04",
    title: "Project Execution",
    description:
      "The approved design comes to life through coordinated execution, material selection and quality checks.",
    duration: "On-site Implementation",
  },
  {
    number: "05",
    title: "Final Handover",
    description:
      "We review the completed space, check the finishing details and hand over your thoughtfully designed interior.",
    duration: "Completion",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-[#F4F1EA] px-5 py-12 text-[#38342F] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* SECTION INTRO */}
        <div className="mb-9 grid gap-4 sm:mb-11 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-12">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[10px] font-medium uppercase tracking-[0.19em] text-[#A18B70]">
                Project Timeline
              </p>
            </div>

            <h2 className="max-w-[520px] font-serif text-[28px] font-medium leading-[1.18] tracking-tight sm:text-[36px] lg:text-[40px]">
              A Clear Journey,
              <span className="block text-[#A18B70]">
                From Start to Finish.
              </span>
            </h2>
          </div>

          <p className="max-w-[430px] text-[12px] leading-[1.8] text-[#71695F] sm:text-[13px] lg:justify-self-end">
            A well-organised process keeps every stage connected.
            We maintain clear communication and thoughtful
            coordination throughout your project.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative border-t border-[#D8CFC2]">

          {timeline.map((item, index) => (
            <div
              key={item.number}
              className="grid grid-cols-[42px_1fr] gap-3 border-b border-[#D8CFC2] py-5 sm:grid-cols-[55px_1fr_180px] sm:gap-5 sm:py-6 lg:grid-cols-[75px_1fr_220px] lg:gap-8 lg:py-7"
            >

              {/* NUMBER */}
              <div className="pt-0.5">
                <span className="font-serif text-[20px] leading-none text-[#A18B70] sm:text-[24px] lg:text-[27px]">
                  {item.number}
                </span>
              </div>

              {/* CONTENT */}
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-serif text-[17px] font-medium leading-tight sm:text-[20px] lg:text-[23px]">
                    {item.title}
                  </h3>

                  {index === 0 && (
                    <span className="bg-[#E6DED2] px-2 py-1 text-[8px] font-medium uppercase tracking-[0.12em] text-[#8D7962]">
                      Begin
                    </span>
                  )}

                  {index === timeline.length - 1 && (
                    <span className="bg-[#E6DED2] px-2 py-1 text-[8px] font-medium uppercase tracking-[0.12em] text-[#8D7962]">
                      Complete
                    </span>
                  )}
                </div>

                <p className="mt-2 max-w-[570px] text-[11px] leading-[1.8] text-[#71695F] sm:text-[12px]">
                  {item.description}
                </p>

                {/* MOBILE STAGE LABEL */}
                <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.12em] text-[#A18B70] sm:hidden">
                  {item.duration}
                </p>
              </div>

              {/* DESKTOP STAGE LABEL */}
              <div className="hidden items-center justify-end sm:flex">
                <span className="text-right text-[10px] font-medium uppercase tracking-[0.13em] text-[#8D7962] lg:text-[11px]">
                  {item.duration}
                </span>
              </div>

            </div>
          ))}

        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-6 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] leading-[1.7] text-[#71695F] sm:text-[11px]">
            Every project is unique. Timelines are planned according
            to the scope and requirements of your space.
          </p>

          <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#A18B70]">
            Thoughtfully Planned · Carefully Delivered
          </span>
        </div>

      </div>
    </section>
  );
}
