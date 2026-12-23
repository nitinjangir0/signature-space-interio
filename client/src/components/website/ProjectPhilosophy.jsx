
import Image from "next/image";

const principles = [
  {
    number: "01",
    title: "Thoughtful Planning",
    description:
      "Every space begins with understanding how it will be used, ensuring a balance between comfort, functionality and aesthetics.",
  },
  {
    number: "02",
    title: "Material & Detail",
    description:
      "Carefully considered materials, textures and finishes bring depth, character and refinement to every interior.",
  },
  {
    number: "03",
    title: "Timeless Design",
    description:
      "We focus on creating interiors that feel personal, balanced and elegant beyond changing design trends.",
  },
];

export default function ProjectPhilosophy() {
  return (
    <section className="bg-[#F4F1EA] px-4 py-9 text-[#38342F] sm:px-8 sm:py-11 lg:px-14 lg:py-14">
      <div className="mx-auto grid max-w-7xl items-center gap-7 sm:gap-9 lg:grid-cols-2 lg:gap-14">

        {/* LEFT IMAGE */}
        <div className="group relative aspect-[5/4] overflow-hidden bg-[#DED5C8] sm:aspect-[4/3] lg:aspect-[4/5]">

          <Image
            src="/images/project-residential.png"
            alt="Modern luxury residential interior by Signature Space Interio"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* IMAGE CAPTION */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between sm:bottom-6 sm:left-6 sm:right-6">
            <div className="border-l border-white/70 pl-3">
              <p className="mb-1 text-[8px] uppercase tracking-[0.2em] text-white/75">
                Design Philosophy
              </p>

              <p className="font-serif text-base text-white sm:text-lg">
                Spaces with meaning.
              </p>
            </div>

            <span className="text-[8px] tracking-[0.16em] text-white/75">
              SS — 01
            </span>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:py-2">

          {/* EYEBROW */}
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-6 bg-[#A18B70]" />

            <p className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#A18B70] sm:text-[9px]">
              Our Design Philosophy
            </p>
          </div>

          {/* HEADING */}
          <h2 className="mb-4 font-serif text-[27px] leading-[1.2] tracking-tight sm:text-3xl lg:text-[38px]">
            Beyond beautiful.
            <br />
            <span className="italic text-[#A18B70]">
              Designed with purpose.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mb-6 max-w-lg text-[10px] leading-[1.8] text-[#71695F] sm:text-[11px]">
            We believe exceptional interiors are created when thoughtful
            planning, meaningful details and individual expression come
            together in harmony.
          </p>

          {/* PRINCIPLES */}
          <div className="border-t border-[#A18B70]/40">
            {principles.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-[24px_1fr] gap-3 border-b border-[#A18B70]/40 py-4 sm:grid-cols-[30px_1fr] sm:gap-4 sm:py-5"
              >
                <span className="pt-1 text-[8px] tracking-wider text-[#A18B70]">
                  {item.number}
                </span>

                <div>
                  <h3 className="mb-1.5 font-serif text-base tracking-tight sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="max-w-md text-[9px] leading-[1.8] text-[#71695F] sm:text-[10px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
