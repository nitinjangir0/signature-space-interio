
const benefits = [
  {
    number: "01",
    title: "Personalized Design",
    description:
      "Every space is designed around your lifestyle, preferences and requirements.",
  },
  {
    number: "02",
    title: "Functional Planning",
    description:
      "Smart layouts that balance everyday comfort, usability and aesthetics.",
  },
  {
    number: "03",
    title: "Material Detailing",
    description:
      "Carefully selected materials, textures and finishes for a refined look.",
  },
  {
    number: "04",
    title: "Complete Support",
    description:
      "Guidance throughout the design journey, from the first idea to execution.",
  },
];

export default function ServicesBenefits() {
  return (
    <section className="bg-[#F4F1EA] px-4 py-10 text-[#38342F] sm:px-7 sm:py-12 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 max-w-lg sm:mb-8">
          <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#A18B70] sm:text-[10px]">
            The Signature Difference
          </span>

          <h2 className="mt-2 font-serif text-[26px] leading-[1.2] sm:text-3xl lg:text-4xl">
            More than design,
            <span className="text-[#A18B70]"> an experience.</span>
          </h2>

          <p className="mt-2 max-w-md text-[12px] leading-[1.65] text-[#5F574E] sm:text-[13px]">
            We bring thoughtful planning, creative direction and attention
            to detail to every project.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="min-h-[145px] border border-[#BFAF9B] bg-[#FAF8F3] p-3 sm:min-h-[160px] sm:p-4 lg:p-5"
            >
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-[#A18B70] bg-[#DED5C8] px-1.5 text-[10px] font-bold leading-none tabular-nums text-[#38342F]">
                {benefit.number}
              </span>

              <h3 className="mt-3 font-serif text-[15px] font-medium leading-[1.35] text-[#38342F] sm:mt-4 sm:text-lg">
                {benefit.title}
              </h3>

              <p className="mt-2 text-[11px] leading-[1.6] text-[#5F574E] sm:text-xs sm:leading-[1.7]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
