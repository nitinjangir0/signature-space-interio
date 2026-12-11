
const BRAND = {
  cream: "#F7F4EA",
  sage: "#87A96B",
  brown: "#5A3E2B",
  orange: "#D5851F",
};

const projectImage = "/images/interior%20by%20rj.jpg";

const projects = [
  {
    number: "01",
    title: "The Modern Residence",
    category: "RESIDENTIAL INTERIOR",
    image: projectImage,
    size: "large",
  },
  {
    number: "02",
    title: "The Luxury Living",
    category: "LUXURY INTERIOR",
    image: projectImage,
    size: "small",
  },
  {
    number: "03",
    title: "Contemporary Spaces",
    category: "HOME INTERIOR",
    image: projectImage,
    size: "small",
  },
];

const services = [
  {
    number: "01",
    title: "Residential Interiors",
    description:
      "Thoughtfully designed homes that reflect your personality and lifestyle.",
  },
  {
    number: "02",
    title: "Commercial Interiors",
    description:
      "Functional and inspiring spaces designed for businesses and workplaces.",
  },
  {
    number: "03",
    title: "Space Planning",
    description:
      "Intelligent layouts that make every corner feel purposeful.",
  },
  {
    number: "04",
    title: "3D Visualization",
    description:
      "A detailed preview of your future space before execution.",
  },
];

const reasons = [
  "Personalized design approach",
  "Professional 3D visualization",
  "Thoughtful material selection",
  "Functional space planning",
  "Transparent communication",
  "Dedicated design support",
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding your lifestyle, needs and design vision.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Creating a design direction that feels uniquely yours.",
  },
  {
    number: "03",
    title: "Refine",
    description: "Perfecting layouts, materials, finishes and details.",
  },
  {
    number: "04",
    title: "Create",
    description: "Bringing the approved design vision to life.",
  },
];

function Eyebrow({ children }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#D5851F]">
      {children}
    </p>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#5A3E2B] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-8 text-[#5A3E2B]/80 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F7F4EA]">

      {/* HERO SECTION */}
      <section className="relative min-h-[680px] bg-[#F7F4EA] lg:min-h-[760px]">
        <div className="mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-10 lg:min-h-[760px] lg:grid-cols-[0.9fr_1.1fr] lg:px-16">

          <div className="relative z-10 py-8 lg:py-16">
            <Eyebrow>INTERIOR DESIGN STUDIO · JAIPUR</Eyebrow>

            <h1 className="mt-7 max-w-[650px] font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#5A3E2B] sm:text-6xl lg:text-[76px]">
              Spaces that
              <br />
              <span className="italic text-[#87A96B]">feel like</span>
              <br />
              they belong.
            </h1>

            <p className="mt-7 max-w-[430px] text-sm leading-8 text-[#5A3E2B]/80 sm:text-base">
              We create thoughtful interiors where timeless aesthetics
              meet the way you live, work and experience life.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="/projects"
                className="inline-flex items-center gap-4 bg-[#5A3E2B] px-7 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#F7F4EA] transition hover:bg-[#87A96B]"
              >
                Explore Our Work <span>↗</span>
              </a>

              <a
                href="/contact"
                className="border-b border-[#5A3E2B] pb-2 text-xs font-semibold uppercase tracking-[1.5px] text-[#5A3E2B] transition hover:text-[#D5851F]"
              >
                Let's Talk
              </a>
            </div>

            <div className="mt-16 flex items-center gap-4">
              <span className="h-px w-12 bg-[#D5851F]" />
              <p className="text-[10px] uppercase tracking-[3px] text-[#5A3E2B]">
                Designed with intention
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#87A96B] sm:-right-6 sm:-top-6" />

            <div className="relative h-[430px] overflow-hidden sm:h-[550px] lg:h-[640px]">
              <img
                src={projectImage}
                alt="Signature Space Interio interior design"
                className="h-full w-full object-cover"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-[#5A3E2B]/80 p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[3px] text-[#D5851F]">
                  Signature Space Interio
                </p>
                <p className="mt-2 font-serif text-2xl text-[#F7F4EA] sm:text-3xl">
                  A space of your own.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-5 hidden h-20 w-20 items-center justify-center rounded-full bg-[#87A96B] text-center text-xs font-semibold uppercase tracking-wider text-[#F7F4EA] sm:flex">
              Design
              <br />
              Studio
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-[#5A3E2B]/10 bg-[#F7F4EA] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <Eyebrow>OUR PHILOSOPHY</Eyebrow>

          <div>
            <h2 className="font-serif text-3xl leading-snug text-[#5A3E2B] sm:text-4xl lg:text-5xl">
              Good design is not just about how a space looks.
              <span className="italic text-[#87A96B]">
                {" "}It's about how it makes you feel.
              </span>
            </h2>

            <div className="mt-8 flex justify-end">
              <a
                href="/about"
                className="border-b border-[#D5851F] pb-2 text-xs font-semibold uppercase tracking-[2px] text-[#5A3E2B] hover:text-[#D5851F]"
              >
                Discover Our Story ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-[#F7F4EA] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="A FEW OF OUR FAVOURITES"
              title={<>Spaces with <span className="italic text-[#87A96B]">character.</span></>}
              description="A glimpse into the spaces we imagine, plan and bring to life."
            />

            <a
              href="/projects"
              className="mb-2 whitespace-nowrap border-b border-[#D5851F] pb-2 text-xs font-semibold uppercase tracking-[2px] text-[#5A3E2B] hover:text-[#D5851F]"
            >
              View All Projects ↗
            </a>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <a
                href="/projects"
                key={project.number}
                className={`group block ${
                  index === 0 ? "md:row-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#87A96B]/20 ${
                    index === 0 ? "h-[520px] lg:h-[650px]" : "h-[300px] lg:h-[310px]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 bg-[#F7F4EA] px-4 py-2 text-[10px] font-semibold tracking-[2px] text-[#5A3E2B]">
                    {project.number}
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F4EA] text-xl text-[#5A3E2B] transition group-hover:bg-[#87A96B] group-hover:text-[#F7F4EA]">
                    ↗
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[2px] text-[#D5851F]">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#5A3E2B]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="mt-2 text-xs text-[#5A3E2B]/70">
                    Jaipur
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#87A96B]/15 px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title={<>Designing spaces, <span className="italic text-[#87A96B]">beautifully.</span></>}
            description="From the first idea to the smallest detail, we bring clarity and creativity to every space."
          />

          <div className="mt-14 border-t border-[#5A3E2B]/20">
            {services.map((service) => (
              <a
                href="/services"
                key={service.number}
                className="group grid gap-4 border-b border-[#5A3E2B]/20 py-7 transition md:grid-cols-[80px_1fr_1fr_40px] md:items-center"
              >
                <span className="text-xs tracking-[2px] text-[#D5851F]">
                  {service.number}
                </span>

                <h3 className="font-serif text-2xl text-[#5A3E2B] transition group-hover:translate-x-2 group-hover:text-[#87A96B] sm:text-3xl">
                  {service.title}
                </h3>

                <p className="max-w-md text-sm leading-7 text-[#5A3E2B]/80">
                  {service.description}
                </p>

                <span className="text-2xl text-[#5A3E2B] transition group-hover:translate-x-2 group-hover:text-[#D5851F]">
                  ↗
                </span>
              </a>
            ))}
          </div>

          <div className="mt-9">
            <a
              href="/services"
              className="text-xs font-semibold uppercase tracking-[2px] text-[#5A3E2B] hover:text-[#D5851F]"
            >
              Explore All Services →
            </a>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-[#F7F4EA] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>THE SIGNATURE DIFFERENCE</Eyebrow>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#5A3E2B] sm:text-5xl lg:text-6xl">
              Your vision.
              <br />
              Our <span className="italic text-[#87A96B]">attention.</span>
              <br />
              Every detail.
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#5A3E2B]/80">
              Every project deserves a thoughtful approach.
              We balance beauty, comfort and functionality
              to create interiors that feel right.
            </p>

            <a
              href="/about"
              className="mt-8 inline-flex items-center gap-4 bg-[#5A3E2B] px-7 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#F7F4EA] transition hover:bg-[#87A96B]"
            >
              More About Us ↗
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            {reasons.map((reason, index) => (
              <div key={reason} className="border-t border-[#87A96B] pt-5">
                <span className="font-serif text-3xl italic text-[#D5851F]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-sm font-semibold leading-6 text-[#5A3E2B]">
                  {reason}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="bg-[#5A3E2B] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1100px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -bottom-4 -left-4 h-full w-full border border-[#D5851F]" />
            <div className="relative flex aspect-[4/5] items-center justify-center bg-[#87A96B]">
              <span className="font-serif text-8xl italic text-[#F7F4EA]">
                RJ
              </span>
            </div>
          </div>

          <div className="md:pl-10">
            <Eyebrow>THE MIND BEHIND THE DESIGNS</Eyebrow>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#F7F4EA] sm:text-5xl lg:text-6xl">
              Meet Rahul
              <br />
              <span className="italic text-[#87A96B]">Jangir.</span>
            </h2>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[2px] text-[#D5851F]">
              Interior Designer & Creative Director
            </p>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#F7F4EA]/85">
              With a passion for architecture, interiors and thoughtful
              spatial design, Rahul Jangir focuses on creating spaces
              that bring together visual character and everyday
              functionality.
            </p>

            <a
              href="/about"
              className="mt-8 inline-flex border-b border-[#D5851F] pb-2 text-xs font-semibold uppercase tracking-[2px] text-[#F7F4EA] hover:text-[#D5851F]"
            >
              Know Our Story ↗
            </a>
          </div>
        </div>
      </section>

      {/* DESIGN PROCESS */}
      <section className="bg-[#F7F4EA] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title={<>A thoughtful journey, <span className="italic text-[#87A96B]">step by step.</span></>}
            centered
          />

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-[#87A96B] pt-6">
                <span className="font-serif text-4xl italic text-[#D5851F]">
                  {step.number}
                </span>
                <h3 className="mt-6 font-serif text-2xl text-[#5A3E2B]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#5A3E2B]/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JAIPUR */}
      <section className="bg-[#87A96B]/15 px-5 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[900px] text-center">
          <Eyebrow>ROOTED IN JAIPUR</Eyebrow>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#5A3E2B] sm:text-5xl lg:text-6xl">
            Thoughtful interiors
            <br />
            <span className="italic text-[#87A96B]">across Jaipur.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#5A3E2B]/80 sm:text-base">
            Signature Space Interio offers residential and commercial
            interior design services in Jaipur. From apartments and
            villas to offices and commercial spaces, we believe every
            environment deserves a design that feels considered,
            personal and purposeful.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-flex items-center gap-4 border-b border-[#D5851F] pb-2 text-xs font-semibold uppercase tracking-[2px] text-[#5A3E2B] hover:text-[#D5851F]"
          >
            Discuss Your Project ↗
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F7F4EA] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1000px] text-center">
          <Eyebrow>LET'S CREATE SOMETHING MEANINGFUL</Eyebrow>

          <h2 className="mt-6 font-serif text-5xl font-medium leading-[1.1] text-[#5A3E2B] sm:text-6xl lg:text-7xl">
            Your space.
            <br />
            <span className="italic text-[#87A96B]">Your story.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#5A3E2B]/80">
            Have a space in mind? Let's talk about your ideas
            and create something that feels truly yours.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/917340369704"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#5A3E2B] px-8 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#F7F4EA] transition hover:bg-[#87A96B]"
            >
              WhatsApp Us ↗
            </a>

            <a
              href="tel:+917340369704"
              className="border border-[#5A3E2B] px-8 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#5A3E2B] transition hover:bg-[#87A96B] hover:text-[#F7F4EA]"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
