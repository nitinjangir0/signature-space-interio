
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-[#eaf0f5] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[2.5px] text-[#a77b3f]">
            About Signature Space Interio
          </p>

          <h1
            id="about-title"
            className="mt-4 text-3xl font-semibold leading-tight tracking-[-1px] text-[#173247] sm:text-4xl lg:text-5xl"
          >
            Designing Spaces
            <br />
            <span className="text-[#a77b3f]">
              That Feel Like You
            </span>
          </h1>

          <p className="mt-6 text-sm leading-7 text-[#536977] sm:text-base">
            Signature Space Interio is an architecture and interior design
            studio focused on creating refined, functional and timeless
            spaces for modern lifestyles.
          </p>

          <p className="mt-4 text-sm leading-7 text-[#536977] sm:text-base">
            From residential homes and apartments to luxury villas,
            offices and commercial spaces, every project is carefully
            designed around the client's lifestyle, requirements
            and vision.
          </p>

          {/* DESIGNER INFO */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#a77b3f]/40 bg-white/60 font-bold text-[#a77b3f]">
              RJ
            </div>

            <div>
              <h2 className="text-sm font-bold text-[#173247]">
                Rahul Jangir (RJ)
              </h2>
              <p className="text-xs text-[#536977]">
                Interior Designer & Creative Director
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="mt-7 inline-flex rounded-full bg-[#17384d] px-6 py-3 text-xs font-bold uppercase tracking-[1px] text-white transition hover:-translate-y-0.5 hover:bg-[#102d40]"
          >
            Know More About Us
          </a>
        </div>

        {/* RIGHT FEATURE CARDS */}
        <div className="rounded-[28px] border border-white/80 bg-white/45 p-5 shadow-[0_20px_60px_rgba(30,55,70,0.12)] backdrop-blur-xl sm:p-9">

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <FeatureBox
              icon="01"
              title="Creative Design"
              text="Unique concepts designed around your lifestyle."
            />

            <FeatureBox
              icon="02"
              title="3D Visualization"
              text="Experience your space before execution."
            />

            <FeatureBox
              icon="03"
              title="Premium Materials"
              text="Thoughtful selection of finishes and materials."
            />

            <FeatureBox
              icon="04"
              title="Project Support"
              text="Design guidance from concept to completion."
            />

          </div>
        </div>

      </div>
    </section>
  );
}


/* FEATURE BOX COMPONENT */

function FeatureBox({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-white/80 bg-white/45 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/70 hover:shadow-lg">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#a77b3f]/10 text-sm font-bold text-[#a77b3f]">
        {icon}
      </div>

      <h3 className="text-base font-semibold text-[#173247]">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-[#536977] sm:text-sm">
        {text}
      </p>

    </div>
  );
}
