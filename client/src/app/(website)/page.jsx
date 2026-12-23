
import Image from "next/image";
import Link from "next/link";

import HeroSection from "@/components/website/HeroSection";
import IntroSection from "@/components/website/IntroSection";
import ProjectsSection from "@/components/website/ProjectsSection";
import ProjectPhilosophy from "@/components/website/ProjectPhilosophy";

// Services data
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

// Why choose us data
const reasons = [
  "Personalized design approach",
  "Professional 3D visualization",
  "Thoughtful material selection",
  "Functional space planning",
  "Transparent communication",
  "Dedicated design support",
];

// Design process data
const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding your lifestyle, needs and design vision.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "Creating a design direction that feels uniquely yours.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "Perfecting layouts, materials, finishes and details.",
  },
  {
    number: "04",
    title: "Create",
    description:
      "Bringing the approved design vision to life.",
  },
];

// Reusable section label
function SectionLabel({ children, light = false }) {
  return (
    <p
      className={`text-[10px] font-medium uppercase tracking-[0.2em] ${
        light ? "text-[#C0A98C]" : "text-[#A18B70]"
      }`}
    >
      {children}
    </p>
  );
}

// Homepage
export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F4F1EA] text-[#38342F]">

      {/* 01. Hero */}
      <HeroSection />

      {/* 02. Introduction */}
      <IntroSection />

      {/* 03. Selected Projects */}
      <ProjectsSection />

      {/* 04. Project Philosophy */}
      <ProjectPhilosophy />

      {/* 05. Services */}
      <section
        id="services"
        className="bg-[#F4F1EA] px-5 py-14 sm:px-8 md:py-16 lg:px-14"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 max-w-xl">
            <SectionLabel>What We Do</SectionLabel>

            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Designing spaces,
              <span className="italic text-[#A18B70]">
                {" "}beautifully.
              </span>
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#71695F]">
              From the first idea to the smallest detail, we bring
              clarity and creativity to every space.
            </p>
          </div>

          <div className="border-t border-[#38342F]/20">
            {services.map((service) => (
              <Link
                href="/services"
                key={service.number}
                className="group grid gap-2 border-b border-[#38342F]/20 py-5 transition-colors md:grid-cols-[60px_1fr_1fr_24px] md:items-center md:gap-5"
              >
                <span className="text-[10px] tracking-wider text-[#A18B70]">
                  {service.number}
                </span>

                <h3 className="font-serif text-xl transition-colors group-hover:text-[#A18B70] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="max-w-md text-xs leading-6 text-[#71695F]">
                  {service.description}
                </p>

                <span className="text-lg transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-6 inline-flex border-b border-[#38342F] pb-1 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#A18B70]"
          >
            Explore All Services ↗
          </Link>

        </div>
      </section>

      {/* 06. Why Choose Us */}
      <section className="bg-[#DED5C8] px-5 py-14 sm:px-8 md:py-16 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-2 md:items-center md:gap-12">

          <div>
            <SectionLabel>The Signature Difference</SectionLabel>

            <h2 className="mt-3 max-w-md font-serif text-3xl leading-[1.2] sm:text-4xl lg:text-[42px]">
              Your vision.
              <br />
              Our <span className="italic text-[#A18B70]">attention.</span>
              <br />
              Every detail.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#71695F]">
              Every project deserves a thoughtful approach.
              We balance beauty, comfort and functionality
              to create interiors that feel right.
            </p>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-3 border-b border-[#38342F] pb-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#A18B70]"
            >
              More About Us ↗
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-6">
            {reasons.map((reason, index) => (
              <div
                key={reason}
                className="border-t border-[#A18B70] pt-3"
              >
                <span className="font-serif text-2xl italic text-[#A18B70]">
                  0{index + 1}
                </span>

                <h3 className="mt-2 text-xs font-medium leading-5 text-[#38342F] sm:text-sm">
                  {reason}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 07. Founder - Meet Rahul */}
      <section className="bg-[#38342F] px-5 py-14 text-[#F4F1EA] sm:px-8 md:py-16 lg:px-14">
        <div className="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[0.85fr_1.15fr] md:gap-14">

          {/* Rahul's Image */}
          <div className="relative mx-auto w-full max-w-[340px]">
            {/* Decorative Border */}
            <div className="absolute -bottom-3 -left-3 h-full w-full border border-[#A18B70]" />

            {/* Founder Photo */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[#A18B70]">
              <Image
                src="/images/rahul ji.jpeg"
                alt="Rahul Jangir - Founder of Signature Space Interio"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Founder Details */}
          <div>
            <SectionLabel light>
              The Mind Behind The Designs
            </SectionLabel>

            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl lg:text-[46px]">
              Meet Rahul
              <span className="block italic text-[#C0A98C]">
                Jangir.
              </span>
            </h2>

            <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#C0A98C]">
              Interior Designer & Creative Director
            </p>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#F4F1EA]/75">
              With a passion for architecture, interiors and thoughtful
              spatial design, Rahul Jangir focuses on creating spaces
              that bring together visual character and everyday
              functionality.
            </p>

            <Link
              href="/about"
              className="mt-6 inline-flex border-b border-[#C0A98C] pb-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#C0A98C]"
            >
              Know Our Story ↗
            </Link>
          </div>

        </div>
      </section>

      {/* 08. Design Process */}
      <section className="bg-[#F4F1EA] px-5 py-14 sm:px-8 md:py-16 lg:px-14">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-9 max-w-xl text-center">
            <SectionLabel>How We Work</SectionLabel>

            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              A thoughtful journey,
              <span className="italic text-[#A18B70]">
                {" "}step by step.
              </span>
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-t border-[#A18B70] pt-4"
              >
                <span className="font-serif text-3xl italic text-[#A18B70]">
                  {step.number}
                </span>

                <h3 className="mt-3 font-serif text-xl">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#71695F]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 09. Jaipur */}
      <section className="bg-[#DED5C8] px-5 py-14 text-center sm:px-8 md:py-16">
        <div className="mx-auto max-w-3xl">

          <SectionLabel>Rooted In Jaipur</SectionLabel>

          <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
            Thoughtful interiors
            <span className="block italic text-[#A18B70]">
              across Jaipur.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#71695F]">
            Signature Space Interio offers residential and commercial
            interior design services in Jaipur. From apartments and
            villas to offices and commercial spaces, we believe every
            environment deserves a design that feels considered,
            personal and purposeful.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex border-b border-[#38342F] pb-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#A18B70]"
          >
            Discuss Your Project ↗
          </Link>

        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="bg-[#F4F1EA] px-5 py-16 text-center sm:px-8 md:py-20">
        <div className="mx-auto max-w-3xl">

          <SectionLabel>
            Let's Create Something Meaningful
          </SectionLabel>

          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Your space.
            <span className="block italic text-[#A18B70]">
              Your story.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#71695F]">
            Have a space in mind? Let's talk about your ideas
            and create something that feels truly yours.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/917340369704"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#38342F] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:bg-[#A18B70]"
            >
              WhatsApp Us ↗
            </a>

            <a
              href="tel:+917340369704"
              className="border border-[#38342F] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:bg-[#DED5C8]"
            >
              Call Now
            </a>
          </div>

        </div>
      </section>

    </main>
  );
}
