"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 w-full bg-[#171717] text-white">
      
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="font-serif text-2xl tracking-[0.15em]">
                SIGNATURE
              </h2>

              <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-neutral-400">
                Space Interio
              </p>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-neutral-400">
              Creating timeless interiors where elegance,
              functionality and personal style come together.
            </p>

            <div className="mt-7 flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-xs transition hover:bg-white hover:text-black"
              >
                IG
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-xs transition hover:bg-white hover:text-black"
              >
                FB
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-xs transition hover:bg-white hover:text-black"
              >
                IN
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.25em] text-neutral-300">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-neutral-400">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/projects" className="hover:text-white">
                  Projects
                </Link>
              </li>

              <li>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.25em] text-neutral-300">
              Services
            </h3>

            <ul className="space-y-4 text-sm text-neutral-400">
              <li>Residential Interiors</li>
              <li>Commercial Interiors</li>
              <li>Space Planning</li>
              <li>3D Visualization</li>
              <li>Furniture Design</li>
              <li>Turnkey Projects</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.25em] text-neutral-300">
              Contact
            </h3>

            <div className="space-y-5 text-sm text-neutral-400">

              <div>
                <p className="mb-1 text-xs text-neutral-500">
                  PHONE
                </p>

                <a
                  href="tel:+919XXXXXXXXX"
                  className="hover:text-white"
                >
                  +91 9XXXXXXXXX
                </a>
              </div>

              <div>
                <p className="mb-1 text-xs text-neutral-500">
                  EMAIL
                </p>

                <a
                  href="mailto:hello@signatureinterio.com"
                  className="break-all hover:text-white"
                >
                  hello@signatureinterio.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-xs text-neutral-500">
                  STUDIO
                </p>

                <p className="leading-6">
                  Jaipur, Rajasthan
                  <br />
                  India
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-16 border-t border-neutral-800 pt-10">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>
              <p className="font-serif text-2xl sm:text-3xl">
                Let's create your space.
              </p>

              <p className="mt-2 text-sm text-neutral-500">
                Have a project in mind? Let's talk.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-neutral-600 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
            >
              Start a Project
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

          </div>

        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-neutral-800">

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Signature Space Interio.
            All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>

        </div>

      </div>

    </footer>
  );
}