
const services = [
  {
    number: "01",
    title: "Residential Interiors",
    text: "Elegant and functional interiors for apartments, flats and independent homes.",
    detail: "Thoughtfully designed spaces that bring comfort, functionality and timeless elegance to everyday living.",
  },
  {
    number: "02",
    title: "Luxury Villa Interiors",
    text: "Sophisticated villa interiors with architectural detailing and premium finishes.",
    detail: "Bespoke interiors with refined materials, elegant detailing and a distinctive luxury experience.",
  },
  {
    number: "03",
    title: "Commercial Interiors",
    text: "Professional interiors for offices, studios, retail and commercial spaces.",
    detail: "Purpose-driven commercial spaces that balance professional identity, productivity and visual appeal.",
  },
  {
    number: "04",
    title: "Modular Kitchen",
    text: "Modern kitchens designed for functionality, storage and everyday comfort.",
    detail: "Smart layouts, efficient storage and elegant finishes designed around your everyday lifestyle.",
  },
  {
    number: "05",
    title: "Bedroom Interiors",
    text: "Comfortable and personalized bedroom spaces with refined detailing.",
    detail: "Personalized bedroom designs that create a peaceful atmosphere through thoughtful layouts and detailing.",
  },
  {
    number: "06",
    title: "3D Interior Visualization",
    text: "Detailed 3D concepts that help you visualize your final space.",
    detail: "Realistic 3D concepts that help you understand the design, materials and overall look before execution.",
  },
];

function ServiceCard({ service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-[#5A3E2B]/15 bg-[#FBF9F3] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#87A96B] hover:shadow-[0_18px_45px_rgba(90,62,43,0.08)] sm:p-9">

      <div className="flex items-center justify-between">
        <span className="font-serif text-3xl text-[#87A96B]">
          {service.number}
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#5A3E2B]/20 text-xl text-[#5A3E2B] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#D5851F] group-hover:bg-[#D5851F] group-hover:text-white">
          +
        </span>
      </div>

      <div className="mt-12">
        <h3 className="font-serif text-2xl leading-snug text-[#5A3E2B] sm:text-[27px]">
          {service.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-[#5A3E2B]/75">
          {service.text}
        </p>
      </div>

      <div className="mt-7 border-t border-[#5A3E2B]/15 pt-5">
        <p className="text-xs leading-6 text-[#5A3E2B]/65">
          {service.detail}
        </p>
      </div>

      <div className="mt-auto pt-8">
        <div className="h-[2px] w-10 bg-[#D5851F] transition-all duration-500 group-hover:w-20" />
      </div>

    </article>
  );
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EA]">

      {/* Hero Section */}
      <section className="px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12">
        <div className="mx-auto max-w-[1200px]">

          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#D5851F]" />
            <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#87A96B]">
              Signature Space Interio
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">

            <div>
              <h1 className="max-w-[800px] font-serif text-5xl leading-[1.12] tracking-tight text-[#5A3E2B] sm:text-6xl lg:text-7xl">
                Spaces Designed
                <br />
                <span className="italic text-[#87A96B]">
                  Around You.
                </span>
              </h1>
            </div>

            <div className="max-w-[400px] lg:pb-2">
              <p className="text-sm leading-8 text-[#5A3E2B]/75 sm:text-base">
                Every space has a story. We bring that story to life
                through thoughtful planning, timeless aesthetics and
                functional interior design.
              </p>
            </div>

          </div>

          <div className="mt-12 h-px w-full bg-[#5A3E2B]/20" />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#5A3E2B]/60">
            <span>Our Expertise</span>
            <span>Design · Detail · Lifestyle</span>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <div className="mx-auto max-w-[1200px]">

          <div className="mb-10 max-w-[650px]">
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              What We Create
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#5A3E2B] sm:text-4xl lg:text-5xl">
              Complete Interior
              <br />
              Design Solutions
            </h2>

            <p className="mt-5 max-w-[550px] text-sm leading-7 text-[#5A3E2B]/70">
              From intimate residential spaces to sophisticated
              commercial environments, explore our range of
              interior design services.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>

        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-[#87A96B]/15 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              Your Space, Your Story
            </p>

            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight text-[#5A3E2B] sm:text-4xl">
              Good design is not just seen.
              <span className="italic text-[#87A96B]">
                {" "}It is experienced.
              </span>
            </h2>
          </div>

          <p className="max-w-[300px] text-sm leading-7 text-[#5A3E2B]/75">
            Thoughtful spaces, meaningful details and designs
            made to feel like home.
          </p>

        </div>
      </section>

    </main>
  );
}
