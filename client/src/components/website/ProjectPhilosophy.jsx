
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Thoughtful Planning",
    description:
      "Every space begins with understanding how it will be used, creating a natural balance between comfort, functionality and aesthetics.",
  },
  {
    number: "02",
    title: "Material & Detail",
    description:
      "Carefully selected materials, textures and finishes add depth, character and refinement to every interior.",
  },
  {
    number: "03",
    title: "Timeless Design",
    description:
      "We create interiors that feel personal, balanced and elegant, designed to remain meaningful beyond changing trends.",
  },
];

export default function ProjectPhilosophy() {
  return (
    <section className="bg-[#F4F1EA] px-5 py-10 text-[#38342F] sm:px-8 sm:py-12 lg:px-14 lg:py-16">
      <div className="mx-auto grid max-w-[1250px] items-center gap-7 sm:gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

        {/* LEFT IMAGE */}
        <div className="group relative aspect-[5/4] w-full overflow-hidden bg-[#DED5C8] sm:aspect-[5/3.8] lg:aspect-[4/4.5]">
          <Image
            src="/images/project-residential.png"
            alt="Thoughtfully designed modern residential interior by Signature Space Interio"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

          {/* IMAGE CAPTION */}
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between sm:inset-x-6 sm:bottom-6">
            <div className="border-l border-white/70 pl-3">
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[1.7px] text-white/75">
                Design Philosophy
              </p>

              <p className="text-lg font-medium text-white sm:text-xl">
                Spaces with meaning.
              </p>
            </div>

            <span className="text-[10px] font-medium tracking-[1.5px] text-white/80">
              SS — 01
            </span>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="min-w-0 lg:py-2">

          {/* EYEBROW */}
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-7 shrink-0 bg-[#A18B70]" />

            <p className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#A18B70]">
              Our Design Philosophy
            </p>
          </div>

          {/* HEADING */}
          <h2 className="max-w-xl text-[29px] font-medium leading-[1.13] tracking-[-0.9px] sm:text-[36px] lg:text-[42px]">
            Beyond beautiful.
            <span className="mt-1 block text-[#A18B70]">
              Designed with purpose.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-4 max-w-xl text-[12px] leading-[1.85] text-[#71695F] sm:mt-5 sm:text-[13px]">
            We believe exceptional interiors are created when thoughtful
            planning, meaningful details and individual expression come
            together. Every decision has a purpose, shaping spaces that
            feel comfortable, functional and truly personal.
          </p>

          {/* PRINCIPLES */}
          <div className="mt-6 border-t border-[#DED5C8] sm:mt-7">
            {principles.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 border-b border-[#DED5C8] py-4 sm:grid-cols-[34px_minmax(0,1fr)] sm:gap-4 sm:py-[18px]"
              >
                <span className="pt-1 text-[10px] font-semibold tracking-wider text-[#A18B70]">
                  {item.number}
                </span>

                <div className="min-w-0">
                  <h3 className="text-[16px] font-medium leading-tight tracking-[-0.2px] text-[#38342F] sm:text-[17px]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 max-w-lg text-[11px] leading-[1.8] text-[#71695F] sm:text-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM NOTE */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="text-[10px] font-semibold uppercase tracking-[1.3px] text-[#A18B70]">
              Thoughtfully designed. Personally lived.
            </p>

            <ArrowUpRight
              size={19}
              strokeWidth={1.5}
              className="shrink-0 text-[#A18B70]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
