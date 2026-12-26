
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import HeroSection from "@/components/website/HeroSection";
import IntroSection from "@/components/website/IntroSection";
import ProjectsSection from "@/components/website/ProjectsSection";
import ProjectPhilosophy from "@/components/website/ProjectPhilosophy";
import ServicesList from "@/components/website/services/ServicesList";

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

function SectionLabel({ children, light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`h-px w-7 ${
          light ? "bg-[#C0A98C]" : "bg-[#A18B70]"
        }`}
      />
      <p
        className={`text-[10px] font-semibold uppercase tracking-[0.17em] ${
          light ? "text-[#C0A98C]" : "text-[#A18B70]"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F4F1EA] text-[#38342F]">

      {/* 01. HERO */}
      <HeroSection />

      {/* 02. INTRODUCTION */}
      <IntroSection />

      {/* 03. SELECTED PROJECTS */}
      <ProjectsSection />

      {/* 04. PROJECT PHILOSOPHY */}
      <ProjectPhilosophy />

      {/* 05. SERVICES */}
      <ServicesList variant="home" />

      {/* 06. WHY CHOOSE US */}
      <section className="bg-[#DED5C8] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-12">

          {/* LEFT CONTENT */}
          <div>
            <SectionLabel>The Signature Difference</SectionLabel>

            <h2 className="mt-3 max-w-md font-serif text-[29px] leading-[1.15] tracking-tight sm:text-[36px] lg:text-[42px]">
              Your vision.
              <span className="block text-[#A18B70]">
                Our attention.
              </span>
              Every detail.
            </h2>

            <p className="mt-3 max-w-md text-[12px] leading-[1.8] text-[#71695F] sm:text-[13px]">
              Every project deserves a thoughtful approach.
              We balance beauty, comfort and functionality
              to create interiors that feel right.
            </p>

            <Link
              href="/about"
              className="group mt-5 inline-flex items-center gap-2 border-b border-[#38342F] pb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] transition-colors hover:border-[#A18B70] hover:text-[#A18B70]"
            >
              More About Us
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* RIGHT REASONS */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:gap-x-8 sm:gap-y-6">
            {reasons.map((reason, index) => (
              <div
                key={reason}
                className="border-t border-[#A18B70]/70 pt-3"
              >
                <span className="font-serif text-xl leading-none text-[#A18B70] sm:text-2xl">
                  0{index + 1}
                </span>

                <h3 className="mt-2 max-w-[190px] text-[11px] font-medium leading-[1.6] text-[#38342F] sm:text-[13px]">
                  {reason}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. FOUNDER */}
      <section className="bg-[#38342F] px-5 py-10 text-[#F4F1EA] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-16">

          {/* FOUNDER IMAGE */}
          <div className="relative mx-auto w-full max-w-[320px]">
            <div className="absolute -bottom-2.5 -left-2.5 h-full w-full border border-[#A18B70]" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#DED5C8]">
              <Image
                src="/images/rahul ji.jpeg"
                alt="Rahul Jangir - Founder of Signature Space Interio"
                fill
                sizes="(max-width: 768px) 90vw, 320px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* FOUNDER DETAILS */}
          <div className="pt-1 md:py-3">
            <SectionLabel light>
              The Mind Behind The Designs
            </SectionLabel>

            <h2 className="mt-3 font-serif text-[31px] leading-[1.12] sm:text-[38px] lg:text-[46px]">
              Meet Rahul
              <span className="block text-[#C0A98C]">
                Jangir.
              </span>
            </h2>

            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C0A98C]">
              Interior Designer & Creative Director
            </p>

            <p className="mt-4 max-w-lg text-[12px] leading-[1.85] text-[#F4F1EA]/75 sm:text-[13px]">
              With a passion for architecture, interiors and thoughtful
              spatial design, Rahul Jangir focuses on creating spaces
              that bring together visual character and everyday
              functionality.
            </p>

            <Link
              href="/about"
              className="group mt-5 inline-flex items-center gap-2 border-b border-[#C0A98C] pb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] transition-colors hover:text-[#C0A98C]"
            >
              Know Our Story
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 08. DESIGN PROCESS */}
      <section className="bg-[#F4F1EA] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-7xl">

          {/* HEADING */}
          <div className="mb-7 max-w-xl sm:mb-9">
            <SectionLabel>How We Work</SectionLabel>

            <h2 className="mt-3 font-serif text-[28px] leading-[1.15] tracking-tight sm:text-[35px] lg:text-[40px]">
              A thoughtful journey,
              <span className="block text-[#A18B70]">
                step by step.
              </span>
            </h2>

            <p className="mt-3 max-w-md text-[12px] leading-[1.8] text-[#71695F] sm:text-[13px]">
              From understanding your vision to bringing it to life,
              every stage is carefully planned.
            </p>
          </div>

          {/* PROCESS STEPS */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-4 lg:gap-7">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-t border-[#CFC3B3] pt-3.5 transition-colors duration-300 hover:border-[#A18B70] sm:pt-4"
              >
                <span className="font-serif text-[25px] leading-none text-[#A18B70] sm:text-[30px]">
                  {step.number}
                </span>

                <h3 className="mt-3 font-serif text-[18px] text-[#38342F] sm:text-[21px]">
                  {step.title}
                </h3>

                <p className="mt-1.5 max-w-[230px] text-[11px] leading-[1.75] text-[#71695F] sm:text-[12px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. JAIPUR */}
      <section className="bg-[#DED5C8] px-5 py-10 text-center sm:px-8 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-3xl">

          <div className="justify-center">
            <SectionLabel>Rooted In Jaipur</SectionLabel>
          </div>

          <h2 className="mt-3 font-serif text-[29px] leading-[1.16] tracking-tight sm:text-[36px] lg:text-[42px]">
            Thoughtful interiors
            <span className="block text-[#A18B70]">
              across Jaipur.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-[12px] leading-[1.85] text-[#71695F] sm:text-[13px]">
            Signature Space Interio offers residential and commercial
            interior design services in Jaipur. From apartments and
            villas to offices and commercial spaces, we believe every
            environment deserves a design that feels considered,
            personal and purposeful.
          </p>

          <Link
            href="/contact"
            className="group mt-5 inline-flex items-center gap-2 border-b border-[#38342F] pb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] transition-colors hover:border-[#A18B70] hover:text-[#A18B70]"
          >
            Discuss Your Project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="bg-[#F4F1EA] px-5 py-12 text-center sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl">

          <div className="justify-center">
            <SectionLabel>
              Let's Create Something Meaningful
            </SectionLabel>
          </div>

          <h2 className="mt-4 font-serif text-[35px] leading-[1.1] tracking-tight sm:text-5xl lg:text-[58px]">
            Your space.
            <span className="block text-[#A18B70]">
              Your story.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-[12px] leading-[1.85] text-[#71695F] sm:text-[13px]">
            Have a space in mind? Let's talk about your ideas
            and create something that feels truly yours.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/917340369704"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[#38342F] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F4F1EA] transition-colors hover:bg-[#A18B70]"
            >
              WhatsApp Us
              <ArrowUpRight size={15} />
            </a>

            <a
              href="tel:+917340369704"
              className="inline-flex items-center justify-center border border-[#38342F] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#38342F] transition-colors hover:bg-[#DED5C8]"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
