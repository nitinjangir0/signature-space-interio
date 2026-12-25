
import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    number: "01",
    category: "Interior Tips",
    title: "Smart Ways to Make Small Spaces Feel Bigger",
    description:
      "Simple layout ideas and clever design choices that make compact spaces feel open and comfortable.",
    image: "/images/project-residential.png",
    readTime: "4 Min Read",
  },
  {
    number: "02",
    category: "Colour Guide",
    title: "Choosing the Perfect Colour Palette for Your Home",
    description:
      "Explore timeless colour combinations that bring warmth, balance and personality to your interiors.",
    image: "/images/project-bedroom.png",
    readTime: "5 Min Read",
  },
  {
    number: "03",
    category: "Design Trends",
    title: "Modern Interior Trends That Feel Timeless",
    description:
      "Discover thoughtful design trends that combine contemporary aesthetics with everyday comfort.",
    image: "/images/project-contemporary.png",
    readTime: "6 Min Read",
  },
  {
    number: "04",
    category: "Materials",
    title: "How to Choose the Right Materials for Your Home",
    description:
      "A practical guide to selecting finishes, textures and materials for beautiful lasting spaces.",
    image: "/images/project-commercial.png",
    readTime: "5 Min Read",
  },
  {
    number: "05",
    category: "Kitchen Design",
    title: "Designing a Kitchen That Works Beautifully",
    description:
      "Explore functional layouts, smart storage and elegant details for a well-planned kitchen.",
    image: "/images/project-kitchen.png",
    readTime: "4 Min Read",
  },
  {
    number: "06",
    category: "Luxury Living",
    title: "Creating a Luxury Villa with Thoughtful Details",
    description:
      "See how proportions, lighting and carefully chosen finishes create a refined living experience.",
    image: "/images/project-villas.png",
    readTime: "7 Min Read",
  },
];

export default function LatestInsights() {
  return (
    <section
      id="latest-insights"
      className="bg-[#FAF8F3] px-4 py-9 text-[#38342F] sm:px-8 sm:py-12 lg:px-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
          <div className="max-w-xl">
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A18B70] sm:text-[10px]">
              Explore Our Journal
            </span>

            <h2 className="mt-1.5 font-serif text-[24px] font-medium leading-tight sm:text-3xl lg:text-[34px]">
              Latest Insights
            </h2>

            <p className="mt-2 max-w-md text-[11px] leading-[1.7] text-[#71695F] sm:text-xs">
              Ideas, inspiration and practical knowledge for thoughtfully
              designed spaces.
            </p>
          </div>

          <span className="hidden pb-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#A18B70] sm:block">
            02 / Our Journal
          </span>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {articles.map((article) => (
            <article
              key={article.number}
              className="group flex min-w-0 flex-col overflow-hidden border border-[#DED5C8] bg-[#F4F1EA] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_3px_0_#DED5C8]"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#DED5C8]">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <span className="absolute left-2 top-2 max-w-[calc(100%-16px)] truncate bg-[#29251F]/75 px-2 py-1 text-[7px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm sm:left-3 sm:top-3 sm:text-[8px]">
                  {article.category}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-3 sm:p-4 lg:p-5">

                {/* Article Meta */}
                <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="text-[8px] font-semibold tracking-[0.08em] text-[#A18B70] sm:text-[9px]">
                    {article.number} / JOURNAL
                  </span>

                  <span className="text-[7px] text-[#71695F] sm:text-[8px]">
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-[13px] font-medium leading-[1.4] sm:text-[16px] sm:leading-[1.4] lg:text-[19px]">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="mt-2 hidden text-[11px] leading-[1.7] text-[#71695F] sm:block">
                  {article.description}
                </p>

                {/* Read More */}
                <div className="mt-auto pt-3 sm:pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-7 items-center gap-1.5 border-b border-[#A18B70] pb-1 text-[8px] font-semibold uppercase tracking-[0.09em] text-[#38342F] transition-colors hover:text-[#A18B70] sm:text-[9px]"
                  >
                    Read More
                    <span className="text-xs">↗</span>
                  </Link>
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8">
          <span className="h-px w-7 bg-[#C9BBA8]" />

          <p className="text-center text-[8px] font-medium uppercase tracking-[0.13em] text-[#71695F] sm:text-[9px]">
            Inspiration for Better Living
          </p>

          <span className="h-px w-7 bg-[#C9BBA8]" />
        </div>

      </div>
    </section>
  );
}
