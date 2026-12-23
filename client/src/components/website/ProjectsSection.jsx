
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  "All Projects",
  "Residential",
  "Luxury Villa",
  "Commercial",
  "Modular Kitchen",
  "Bedroom",
];

const projects = [
  {
    number: "01",
    title: "The Modern Residence",
    category: "Residential",
    type: "Residential Interior",
    image: "/images/project-residential.png",
    position: "object-center",
  },
  {
    number: "02",
    title: "The Luxury Living",
    category: "Luxury Villa",
    type: "Luxury Villa",
    image: "/images/project-villas.png",
    position: "object-center",
  },
  {
    number: "03",
    title: "Contemporary Spaces",
    category: "Residential",
    type: "Contemporary Interior",
    image: "/images/project-contemporary.png",
    position: "object-center",
  },
  {
    number: "04",
    title: "Modern Workspace",
    category: "Commercial",
    type: "Commercial Interior",
    image: "/images/project-commercial.png",
    position: "object-center",
  },
  {
    number: "05",
    title: "The Elegant Kitchen",
    category: "Modular Kitchen",
    type: "Modular Kitchen",
    image: "/images/project-kitchen.png",
    position: "object-center",
  },
  {
    number: "06",
    title: "Villa Serenity",
    category: "Bedroom",
    type: "Luxury Bedroom",
    image: "/images/project-bedroom.png",
    position: "object-center",
  },
];

export default function ProjectsSection({ variant = "home" }) {
  const isHome = variant === "home";

  const [activeCategory, setActiveCategory] = useState("All Projects");
  const sliderRef = useRef(null);

  const filteredProjects = isHome
    ? projects
    : activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const moveSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: sliderRef.current.clientWidth * direction,
      behavior: "smooth",
    });
  };

  const ProjectCard = ({ project }) => (
    <article
      className={`group min-w-0 ${
        isHome
          ? "w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3.5rem)/3)]"
          : ""
      }`}
    >
      {/* PROJECT IMAGE */}
      <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-[#DED5C8]">
        <Image
          src={project.image}
          alt={`${project.title} - ${project.type}`}
          fill
          unoptimized
          sizes={
            isHome
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className={`object-cover ${project.position} transition-transform duration-700 ease-out group-hover:scale-105`}
        />

        {/* DARK OVERLAY */}
        <div className="pointer-events-none absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-black/25" />

        {/* BOTTOM GRADIENT */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent opacity-90" />

        {/* PROJECT NUMBER */}
        <span className="absolute left-3 top-3 z-10 bg-[#F4F1EA]/95 px-3 py-2 text-[10px] tracking-wider text-[#38342F]">
          {project.number}
        </span>

        {/* IMAGE CATEGORY */}
        <span className="absolute bottom-4 left-4 z-10 text-[9px] font-medium uppercase tracking-[0.18em] text-white/95">
          {project.type}
        </span>

        {/* HOVER ARROW */}
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/10 text-sm text-white backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#38342F]"
        >
          ↗
        </span>
      </div>

      {/* PROJECT DETAILS */}
      <div className="mt-3 flex items-start justify-between gap-3 border-b border-[#A18B70]/40 pb-3">
        <div>
          <p className="mb-1 text-[8px] font-medium uppercase tracking-[0.19em] text-[#A18B70] sm:text-[9px]">
            {project.type}
          </p>

          <h3 className="font-serif text-lg tracking-tight text-[#38342F] sm:text-xl">
            {project.title}
          </h3>
        </div>

        <span className="mt-1 text-base text-[#71695F] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
          ↗
        </span>
      </div>
    </article>
  );

  return (
    <section
      id={isHome ? "projects" : undefined}
      aria-labelledby="projects-heading"
      className="bg-[#F4F1EA] px-5 py-10 text-[#38342F] sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADER */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1 flex items-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#A18B70] sm:text-[10px]">
                {isHome ? "Selected Portfolio" : "Our Portfolio"}
              </p>
            </div>

            <h2
              id="projects-heading"
              className="font-serif text-[30px] leading-tight tracking-tight sm:text-4xl lg:text-[42px]"
            >
              {isHome ? (
                <>
                  Spaces with a
                  <span className="italic text-[#A18B70]">
                    {" "}signature.
                  </span>
                </>
              ) : (
                <>
                  Our Selected
                  <span className="italic text-[#A18B70]">
                    {" "}Projects.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="flex items-end justify-between gap-4 sm:gap-6">
            <p className="max-w-xs text-[11px] leading-6 text-[#71695F] sm:text-xs sm:leading-7">
              A collection of thoughtfully designed spaces shaped by
              materials, details and timeless aesthetics.
            </p>

            {/* HOME SLIDER CONTROLS */}
            {isHome && (
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => moveSlider(-1)}
                  aria-label="Previous projects"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#A18B70]/60 text-[#38342F] transition-all duration-300 hover:bg-[#38342F] hover:text-[#F4F1EA]"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={() => moveSlider(1)}
                  aria-label="Next projects"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#A18B70]/60 text-[#38342F] transition-all duration-300 hover:bg-[#38342F] hover:text-[#F4F1EA]"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CATEGORY FILTERS - PROJECTS PAGE ONLY */}
        {!isHome && (
          <div className="mb-8 flex gap-5 overflow-x-auto border-b border-[#38342F]/15 pb-4 sm:mb-10 sm:flex-wrap sm:gap-x-7 sm:gap-y-4">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`relative shrink-0 pb-2 text-[10px] tracking-[0.06em] transition-colors duration-300 ${
                  activeCategory === category
                    ? "text-[#38342F]"
                    : "text-[#71695F] hover:text-[#38342F]"
                }`}
              >
                {category}

                {activeCategory === category && (
                  <span className="absolute bottom-0 left-0 h-px w-full bg-[#A18B70]" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* PROJECT COUNT - PROJECTS PAGE ONLY */}
        {!isHome && (
          <div className="mb-6 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#71695F]">
              Showing Projects
            </p>

            <p className="text-[10px] text-[#38342F]">
              {filteredProjects.length.toString().padStart(2, "0")} Projects
            </p>
          </div>
        )}

        {/* HOME PROJECT SLIDER */}
        {isHome ? (
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 lg:gap-7"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        ) : (
          /* PROJECTS PAGE GRID */
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-12">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {filteredProjects.length === 0 && (
          <p className="py-16 text-center text-xs text-[#71695F]">
            No projects available in this category.
          </p>
        )}

        {/* BOTTOM CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href={isHome ? "/projects" : "/contact"}
            className="group inline-flex items-center gap-4 border border-[#38342F] px-6 py-3 text-[9px] font-medium uppercase tracking-[0.16em] text-[#38342F] transition-all duration-300 hover:bg-[#38342F] hover:text-[#F4F1EA]"
          >
            {isHome ? "View All Projects" : "Discuss Your Project"}

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
