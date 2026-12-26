
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Images,
} from "lucide-react";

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
  },
  {
    number: "02",
    title: "The Luxury Living",
    category: "Luxury Villa",
    type: "Luxury Villa",
    image: "/images/project-villas.png",
  },
  {
    number: "03",
    title: "Contemporary Spaces",
    category: "Residential",
    type: "Contemporary Interior",
    image: "/images/project-contemporary.png",
  },
  {
    number: "04",
    title: "Modern Workspace",
    category: "Commercial",
    type: "Commercial Interior",
    image: "/images/project-commercial.png",
  },
  {
    number: "05",
    title: "The Elegant Kitchen",
    category: "Modular Kitchen",
    type: "Modular Kitchen",
    image: "/images/project-kitchen.png",
  },
  {
    number: "06",
    title: "Villa Serenity",
    category: "Bedroom",
    type: "Luxury Bedroom",
    image: "/images/project-bedroom.png",
  },
];

export default function ProjectsSection({ variant = "home" }) {
  const isHome = variant === "home";

  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const sliderRef = useRef(null);

  const filteredProjects = isHome
    ? projects
    : activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const maxSlide = Math.max(
    0,
    filteredProjects.length - visibleCount
  );

  // RESPONSIVE VISIBLE CARDS
  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;

      setVisibleCount(
        width >= 1024 ? 3 : width >= 640 ? 2 : 1
      );
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  // GO TO SLIDE
  const goToSlide = useCallback(
    (index) => {
      const slider = sliderRef.current;
      if (!slider) return;

      const targetIndex = Math.max(
        0,
        Math.min(index, maxSlide)
      );

      const targetCard = slider.children[targetIndex];

      if (!targetCard) return;

      const sliderRect = slider.getBoundingClientRect();
      const cardRect = targetCard.getBoundingClientRect();

      slider.scrollTo({
        left:
          slider.scrollLeft + cardRect.left - sliderRect.left,
        behavior: "smooth",
      });

      setCurrentSlide(targetIndex);
    },
    [maxSlide]
  );

  // NEXT / PREVIOUS
  const moveSlider = useCallback(
    (direction) => {
      const nextIndex = currentSlide + direction;

      if (nextIndex > maxSlide) {
        goToSlide(0);
      } else if (nextIndex < 0) {
        goToSlide(maxSlide);
      } else {
        goToSlide(nextIndex);
      }
    },
    [currentSlide, maxSlide, goToSlide]
  );

  // RESET WHEN CATEGORY CHANGES
  useEffect(() => {
    setCurrentSlide(0);

    const slider = sliderRef.current;

    if (slider) {
      slider.scrollTo({
        left: 0,
        behavior: "instant",
      });
    }
  }, [activeCategory]);

  // UPDATE SLIDE AFTER MANUAL SWIPE
  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const sliderRect = slider.getBoundingClientRect();
    const cards = Array.from(slider.children);

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect();
      const distance = Math.abs(
        cardRect.left - sliderRect.left
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCurrentSlide(Math.min(closestIndex, maxSlide));
  };

  // KEEP SLIDER POSITION IN RANGE
  useEffect(() => {
    if (currentSlide > maxSlide) {
      goToSlide(maxSlide);
    }
  }, [currentSlide, maxSlide, goToSlide]);

  // AUTOMATIC SLIDER
  useEffect(() => {
    if (isPaused || maxSlide <= 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((previous) => {
        const next = previous >= maxSlide ? 0 : previous + 1;

        const slider = sliderRef.current;
        const targetCard = slider?.children[next];

        if (slider && targetCard) {
          const sliderRect = slider.getBoundingClientRect();
          const cardRect = targetCard.getBoundingClientRect();

          slider.scrollTo({
            left:
              slider.scrollLeft + cardRect.left - sliderRect.left,
            behavior: "smooth",
          });
        }

        return next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused, maxSlide]);

  // PROJECT CARD
  const ProjectCard = ({ project }) => (
    <article className="group min-w-0 w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3.5rem)/3)]">
      {/* IMAGE */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DED5C8]">
        <Image
          src={project.image}
          alt={`${project.title} - ${project.type}`}
          fill
          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/20" />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* NUMBER */}
        <span className="absolute left-3 top-3 bg-[#F4F1EA] px-3 py-2 text-[10px] font-medium tracking-wider text-[#38342F]">
          {project.number}
        </span>

        {/* CATEGORY */}
        <span className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[1.5px] text-white">
          {project.type}
        </span>

        {/* ICON */}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center border border-white/70 bg-black/10 text-white transition-all duration-300 group-hover:bg-[#F4F1EA] group-hover:text-[#38342F]">
          <ArrowUpRight size={17} strokeWidth={1.5} />
        </span>
      </div>

      {/* DETAILS */}
      <div className="mt-3 flex items-start justify-between gap-3 border-b border-[#DED5C8] pb-3">
        <div>
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[1.3px] text-[#A18B70]">
            {project.type}
          </p>

          <h3 className="text-[16px] font-medium leading-snug tracking-[-0.3px] text-[#38342F] sm:text-lg">
            {project.title}
          </h3>
        </div>

        <ArrowUpRight
          size={18}
          strokeWidth={1.5}
          className="mt-1 shrink-0 text-[#71695F] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </article>
  );

  return (
    <section
      id={isHome ? "projects" : undefined}
      aria-labelledby="projects-heading"
      className="overflow-hidden bg-[#F4F1EA] px-5 py-10 text-[#38342F] sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1250px]">

        {/* HEADER */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-px w-7 bg-[#A18B70]" />

              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#A18B70]">
                {isHome ? "Selected Portfolio" : "Our Portfolio"}
              </p>
            </div>

            <h2
              id="projects-heading"
              className="text-[28px] font-medium leading-tight tracking-[-0.8px] sm:text-4xl lg:text-[42px]"
            >
              {isHome
                ? "Spaces with a signature."
                : "Our Selected Projects."}
            </h2>
          </div>

          <div className="flex items-end justify-between gap-4 sm:gap-6">
            <p className="max-w-[320px] text-[11px] leading-[1.8] text-[#71695F] sm:text-xs">
              A collection of thoughtfully designed spaces shaped by
              materials, details and timeless aesthetics.
            </p>

            {/* DESKTOP ARROWS */}
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => moveSlider(-1)}
                aria-label="Previous projects"
                className="flex h-10 w-10 items-center justify-center border border-[#A18B70]/60 text-[#38342F] transition-colors duration-300 hover:bg-[#38342F] hover:text-[#F4F1EA]"
              >
                <ArrowLeft size={17} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => moveSlider(1)}
                aria-label="Next projects"
                className="flex h-10 w-10 items-center justify-center border border-[#A18B70]/60 text-[#38342F] transition-colors duration-300 hover:bg-[#38342F] hover:text-[#F4F1EA]"
              >
                <ArrowRight size={17} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* CATEGORY FILTERS - PROJECTS PAGE */}
        {!isHome && (
          <div className="mb-7 flex gap-5 overflow-x-auto border-b border-[#38342F]/15 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mb-9 sm:flex-wrap sm:gap-x-7 sm:gap-y-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`relative shrink-0 pb-2 text-[11px] transition-colors duration-300 ${
                  activeCategory === category
                    ? "font-semibold text-[#38342F]"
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

        {/* PROJECT COUNT */}
        {!isHome && (
          <div className="mb-5 flex items-center justify-between">
            <p className="text-[10px] font-medium uppercase tracking-[1.5px] text-[#71695F]">
              Showing Projects
            </p>

            <p className="text-[11px] font-medium text-[#38342F]">
              {String(filteredProjects.length).padStart(2, "0")} Projects
            </p>
          </div>
        )}

        {/* COMMON PROJECT SLIDER */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 lg:gap-7"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        {/* SLIDER CONTROLS */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DED5C8] pt-4 sm:mt-7">
          <div className="flex items-center gap-2">
            <Images
              size={16}
              strokeWidth={1.5}
              className="text-[#A18B70]"
            />

            <span className="text-[10px] font-medium uppercase tracking-[1.2px] text-[#71695F]">
              Swipe to Explore
            </span>
          </div>

          {/* PAGINATION */}
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: maxSlide + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to project slide ${index + 1}`}
                aria-current={
                  currentSlide === index ? "true" : undefined
                }
                className={`h-1.5 transition-all duration-500 ${
                  currentSlide === index
                    ? "w-7 bg-[#A18B70]"
                    : "w-1.5 bg-[#A18B70]/35 hover:bg-[#A18B70]/70"
                }`}
              />
            ))}
          </div>

          {/* SLIDE COUNT */}
          <div className="flex items-center gap-3 text-[10px] tracking-wider text-[#71695F]">
            <span className="font-medium text-[#38342F]">
              {String(currentSlide + 1).padStart(2, "0")}
            </span>

            <span className="h-px w-6 bg-[#A18B70]/50" />

            <span>
              {String(maxSlide + 1).padStart(2, "0")}
            </span>
          </div>

          {/* MOBILE ARROWS */}
          <div className="flex gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => moveSlider(-1)}
              aria-label="Previous projects"
              className="flex h-9 w-9 items-center justify-center border border-[#A18B70]/60 text-[#38342F]"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => moveSlider(1)}
              aria-label="Next projects"
              className="flex h-9 w-9 items-center justify-center border border-[#A18B70]/60 text-[#38342F]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* AUTO SLIDE STATUS */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <span
            className={`h-1.5 w-1.5 ${
              isPaused
                ? "bg-[#A18B70]"
                : "animate-pulse bg-[#87A96B]"
            }`}
          />

          <p className="text-[9px] tracking-wide text-[#71695F]">
            {isPaused
              ? "Slider paused"
              : "Projects changing automatically"}
          </p>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href={isHome ? "/projects" : "/contact"}
            className="group inline-flex items-center gap-4 border border-[#38342F] px-6 py-3 text-[10px] font-semibold uppercase tracking-[1.4px] text-[#38342F] transition-colors duration-300 hover:bg-[#38342F] hover:text-[#F4F1EA]"
          >
            {isHome ? "View All Projects" : "Discuss Your Project"}

            <ArrowRight
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
