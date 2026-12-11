
const designStyles = [
  {
    number: "01",
    title: "Modern",
    subtitle: "Simplicity Meets Functionality",
    description:
      "Clean lines, balanced layouts and thoughtful details come together to create modern spaces that feel stylish, practical and comfortable.",
    features: ["Clean Lines", "Open Layouts", "Smart Functionality"],
  },
  {
    number: "02",
    title: "Luxury",
    subtitle: "A Statement of Timeless Elegance",
    description:
      "Experience sophisticated interiors with rich textures, refined finishes and carefully selected details that create an elevated living experience.",
    features: ["Premium Finishes", "Rich Textures", "Elegant Details"],
  },
  {
    number: "03",
    title: "Minimal",
    subtitle: "Less, But Better",
    description:
      "A calm and clutter-free approach to interiors, where simplicity, natural light and purposeful elements create a peaceful atmosphere.",
    features: ["Simple Forms", "Neutral Spaces", "Clutter-Free Design"],
  },
  {
    number: "04",
    title: "Contemporary",
    subtitle: "Inspired by Modern Living",
    description:
      "Fresh materials, evolving trends and creative combinations create interiors that feel current, expressive and comfortable.",
    features: ["Modern Materials", "Creative Details", "Balanced Colours"],
  },
  {
    number: "05",
    title: "Modern Classic",
    subtitle: "Where Tradition Meets Modernity",
    description:
      "Classic architectural elements blend with contemporary simplicity to create spaces that feel graceful, balanced and timeless.",
    features: ["Classic Details", "Modern Finishes", "Timeless Appeal"],
  },
  {
    number: "06",
    title: "Elegant",
    subtitle: "Beauty in Every Detail",
    description:
      "Soft colours, graceful forms and carefully curated elements create sophisticated interiors with a warm and welcoming character.",
    features: ["Soft Tones", "Graceful Forms", "Refined Styling"],
  },
];

function StyleCard({ style }) {
  return (
    <article className="group relative flex h-full flex-col border border-[#5A3E2B]/15 bg-[#FBF9F3] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#87A96B] hover:shadow-[0_20px_45px_rgba(90,62,43,0.09)] sm:p-9">

      <div className="flex items-center justify-between">
        <span className="font-serif text-3xl text-[#87A96B]">
          {style.number}
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#5A3E2B]/20 text-xl text-[#5A3E2B] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#D5851F] group-hover:bg-[#D5851F] group-hover:text-white">
          +
        </span>
      </div>

      <div className="mt-10">
        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#D5851F]">
          {style.subtitle}
        </p>

        <h2 className="mt-3 font-serif text-3xl text-[#5A3E2B] sm:text-4xl">
          {style.title}
        </h2>

        <p className="mt-5 text-sm leading-7 text-[#5A3E2B]/75">
          {style.description}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {style.features.map((feature) => (
          <span
            key={feature}
            className="rounded-full border border-[#87A96B]/35 bg-[#87A96B]/10 px-3 py-2 text-[10px] font-medium tracking-wide text-[#5A3E2B]"
          >
            {feature}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-9">
        <div className="h-[2px] w-10 bg-[#D5851F] transition-all duration-500 group-hover:w-20" />
      </div>
    </article>
  );
}

export default function DesignPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EA]">

      {/* HERO SECTION */}
      <section className="px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:px-12">

        <div className="mx-auto max-w-[1200px]">

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#D5851F]" />
            <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#87A96B]">
              Signature Space Interio
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">

            <div>
              <h1 className="font-serif text-5xl leading-[1.12] tracking-tight text-[#5A3E2B] sm:text-6xl lg:text-7xl">
                Discover Your
                <br />
                <span className="italic text-[#87A96B]">
                  Design Language.
                </span>
              </h1>
            </div>

            <div className="max-w-[400px] lg:pb-2">
              <p className="text-sm leading-8 text-[#5A3E2B]/75 sm:text-base">
                Your space should reflect your personality.
                Explore different design aesthetics and find
                the style that feels naturally yours.
              </p>
            </div>

          </div>

          <div className="mt-12 h-px bg-[#5A3E2B]/20" />

          <div className="mt-5 flex flex-wrap justify-between gap-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#5A3E2B]/60">
            <span>Explore Our Design Styles</span>
            <span>Inspired Living · Thoughtful Design</span>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-8 border-l-2 border-[#87A96B] pl-6 sm:pl-10 md:grid-cols-2 md:items-center">

          <h2 className="font-serif text-3xl leading-tight text-[#5A3E2B] sm:text-4xl">
            Every style tells a story.
            <br />
            <span className="italic text-[#87A96B]">
              What will yours be?
            </span>
          </h2>

          <p className="max-w-[500px] text-sm leading-8 text-[#5A3E2B]/70">
            From understated minimalism to timeless luxury,
            we believe great interior design begins with
            understanding how you want to feel in your space.
            Discover the aesthetics that inspire you.
          </p>

        </div>
      </section>

      {/* DESIGN STYLE CARDS */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">

        <div className="mx-auto max-w-[1200px]">

          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              Our Design Collection
            </p>

            <h2 className="mt-4 font-serif text-3xl text-[#5A3E2B] sm:text-4xl">
              Explore The Styles
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {designStyles.map((style) => (
              <StyleCard key={style.number} style={style} />
            ))}
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#87A96B]/15 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#D5851F]">
              Let's Design Together
            </p>

            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight text-[#5A3E2B] sm:text-4xl">
              Have a style in mind?
              <br />
              <span className="italic text-[#87A96B]">
                Let's bring it to life.
              </span>
            </h2>

            <p className="mt-4 max-w-[500px] text-sm leading-7 text-[#5A3E2B]/70">
              Tell us about your vision and let us create
              a space that feels uniquely yours.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex w-fit items-center gap-4 rounded-full bg-[#5A3E2B] px-7 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-[#F7F4EA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#87A96B]"
          >
            Discuss Your Design
            <span className="text-[#D5851F]">↗</span>
          </a>

        </div>
      </section>

    </main>
  );
}
