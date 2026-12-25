
import Image from "next/image";
import Link from "next/link";

export default function FeaturedArticle() {
  return (
    <section className="bg-[#F4F1EA] px-4 py-9 text-[#38342F] sm:px-8 sm:py-12 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-5 flex items-end justify-between gap-3 sm:mb-7">
          <div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A18B70] sm:text-[10px]">
              Editor's Pick
            </span>

            <h2 className="mt-1.5 font-serif text-[24px] font-medium leading-tight sm:text-3xl lg:text-[34px]">
              Featured Story
            </h2>
          </div>

          <span className="hidden pb-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#71695F] sm:block">
            01 / Featured Article
          </span>
        </div>

        {/* Featured Article */}
        <article className="grid overflow-hidden border border-[#DED5C8] bg-[#FAF8F3] shadow-[0_3px_0_#DED5C8] lg:grid-cols-2">

          {/* Image */}
          <div className="group relative aspect-[16/10] overflow-hidden bg-[#DED5C8] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[370px]">
            <Image
              src="/images/project-contemporary.png"
              alt="Contemporary interior design"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#29251F]/35 to-transparent" />

            <span className="absolute bottom-3 left-3 bg-[#29251F]/65 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.13em] text-white backdrop-blur-sm sm:bottom-4 sm:left-4">
              Featured Article
            </span>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-4 sm:p-6 lg:p-8 xl:p-10">

            {/* Category */}
            <div className="flex flex-wrap items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#A18B70] sm:text-[9px]">
              <span>Interior Design</span>
              <span className="h-1 w-1 rounded-full bg-[#A18B70]" />
              <span>Design Guide</span>
            </div>

            {/* Title */}
            <h3 className="mt-3 max-w-md font-serif text-[23px] font-medium leading-[1.2] sm:mt-4 sm:text-[29px] lg:text-[34px]">
              Creating a Home That Reflects You
            </h3>

            {/* Description */}
            <p className="mt-3 max-w-md text-[11px] leading-[1.75] text-[#71695F] sm:mt-4 sm:text-xs sm:leading-[1.8]">
              A beautiful home is more than just aesthetics. Discover how
              thoughtful layouts, balanced colours and carefully selected
              materials can transform your everyday living experience.
            </p>

            {/* Article Information */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#DED5C8] pt-3 text-[8px] font-medium uppercase tracking-[0.1em] text-[#71695F] sm:mt-6 sm:pt-4 sm:text-[9px]">
              <span>5 Min Read</span>
              <span className="h-1 w-1 rounded-full bg-[#A18B70]" />
              <span>Design Inspiration</span>
            </div>

            {/* Read Article */}
            <div className="mt-5 sm:mt-6">
              <Link
                href="/contact"
                className="group inline-flex min-h-9 items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#38342F] transition-colors hover:text-[#A18B70]"
              >
                Read Article

                <span className="flex h-7 w-7 items-center justify-center border border-[#C9BBA8] text-sm transition-all duration-200 group-hover:border-[#A18B70] group-hover:bg-[#A18B70] group-hover:text-white">
                  ↗
                </span>
              </Link>
            </div>

          </div>
        </article>
      </div>
    </section>
  );
}
