
"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Process", href: "/process" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
  { name: "About", href: "/about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-10">
      <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between rounded-full border border-white/20 bg-[#17232D]/45 px-4 text-[#7f6516] shadow-[0_8px_30px_rgba(0,0,0,0.20)] backdrop-blur-xl sm:h-[68px] sm:px-7 lg:px-9">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F8F7F4]/60 sm:h-9 sm:w-9">
            <span className="font-serif text-[18px] sm:text-[19px]">
              S
            </span>
          </div>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-[13px] tracking-[0.13em] sm:text-[15px]">
              SIGNATURE
            </span>
            <span className="mt-1 text-[7px] tracking-[0.28em] text-[#F8F7F4]/70 sm:text-[8px] sm:tracking-[0.32em]">
              SPACE INTERIO
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative whitespace-nowrap text-[10px] tracking-[0.07em] text-[#F8F7F4]/80 transition-colors duration-300 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CONTACT BUTTON */}
        <Link
          href="tel:+917340369704"
          className="hidden shrink-0 rounded-full border border-[#F8F7F4]/50 bg-white/5 px-5 py-2.5 text-[9px] tracking-[0.12em] text-[#F8F7F4] transition-all duration-300 hover:border-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#17232D] xl:block"
        >
          LET'S TALK
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/5 text-lg text-white transition-colors hover:bg-white/10 xl:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`mx-1 mt-2 overflow-hidden rounded-3xl border border-white/15 bg-[#17232D]/45 text-[#F8F7F4] shadow-[0_12px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 xl:hidden ${
          menuOpen
            ? "max-h-[520px] opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col px-5 py-3 sm:px-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="border-b border-white/10 py-3 text-[11px] tracking-[0.1em] text-white/85 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="tel:+917340369704"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            className="mt-4 rounded-full border border-white/40 bg-white/5 py-3 text-center text-[10px] tracking-[0.12em] transition-colors hover:bg-white hover:text-[#17232D]"
          >
            LET'S TALK
          </Link>
        </nav>
      </div>
    </header>
  );
}
