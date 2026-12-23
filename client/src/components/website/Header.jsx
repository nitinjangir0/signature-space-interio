"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Designs", href: "/designs" },
  { name: "Process", href: "/#process" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
  { name: "About", href: "/about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between rounded-full border border-white/25 bg-black/15 px-5 text-white shadow-lg shadow-black/5 backdrop-blur-[8px] sm:px-8 lg:px-10">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70">
            <span className="font-serif text-[19px]">S</span>
          </div>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-[15px] tracking-[0.13em]">
              SIGNATURE
            </span>
            <span className="mt-1 text-[8px] tracking-[0.32em] text-white/75">
              SPACE INTERIO
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-[10px] tracking-[0.08em] text-white/85 transition-colors duration-300 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CONTACT BUTTON */}
        <Link
          href="tel:+917340369704"
          className="hidden rounded-full border border-white/60 px-5 py-2.5 text-[9px] tracking-[0.12em] transition-all duration-300 hover:bg-white hover:text-[#17232D] xl:block"
        >
          LET'S TALK
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 text-xl text-white xl:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`mx-2 mt-2 overflow-hidden rounded-3xl border border-white/20 bg-black/50 text-white shadow-xl backdrop-blur-xl transition-all duration-300 xl:hidden ${
          menuOpen
            ? "max-h-[430px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col px-6 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="border-b border-white/15 py-3 text-[11px] tracking-[0.1em] text-white/85 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="tel:+917340369704"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            className="mt-4 rounded-full border border-white/50 py-3 text-center text-[10px] tracking-[0.12em]"
          >
            LET'S TALK
          </Link>
        </nav>
      </div>
    </header>
  );
}