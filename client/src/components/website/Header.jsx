
"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Home",
      href: "/",
      label: "Signature Space Interio Home",
    },
    {
      name: "Services",
      href: "/services",
      label: "Interior Design Services",
    },
    {
      name: "Designs",
      href: "/design",
      label: "Interior Design Styles and Designs",
    },
    {
      name: "Process",
      href: "/process",
      label: "Interior Design Process",
    },
    {
      name: "Projects",
      href: "/projects",
      label: "Interior Design Projects",
    },
    {
      name: "Contact",
      href: "/contact",
      label: "Contact Signature Space Interio",
    },
    {
      name: "About",
      href: "/about",
      label: "About Signature Space Interio",
    },
  ];

  return (
    <header
      className="fixed left-0 top-0 z-[100] w-full px-3 pt-3 sm:px-5 sm:pt-4 lg:px-7"
      role="banner"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* MAIN HEADER */}
        <div
          className="
            flex h-[68px] items-center justify-between
            rounded-2xl
            border border-[#5A3E2B]/10
            bg-[#F7F4EA]/90
            px-3
            shadow-[0_10px_35px_rgba(90,62,43,0.09)]
            backdrop-blur-2xl
            sm:h-[74px]
            sm:px-5
            lg:px-6
          "
        >

          {/* BRAND LOGO */}
          <a
            href="/"
            aria-label="Signature Space Interio Home"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          >

            {/* LOGO MARK */}
            <div
              className="
                relative flex h-[43px] w-[43px] shrink-0
                items-center justify-center
                rounded-full
                border border-[#87A96B]/60
                bg-[#87A96B]/10
                transition-all duration-500
                group-hover:scale-105
                group-hover:bg-[#87A96B]/20
              "
            >
              <span className="absolute inset-[4px] rounded-full border border-[#5A3E2B]/20" />

              <span className="absolute left-1/2 top-[7px] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#D5851F]" />

              <span
                className="
                  relative z-10
                  translate-y-[1px]
                  font-serif text-[25px]
                  leading-none
                  tracking-[-0.08em]
                  text-[#5A3E2B]
                  transition-all duration-500
                  group-hover:text-[#87A96B]
                "
              >
                S
              </span>

              <span className="absolute bottom-[7px] left-1/2 h-[1px] w-[8px] -translate-x-1/2 bg-[#D5851F]" />
            </div>

            {/* BRAND NAME */}
            <div className="min-w-0 leading-none">
              <span
                className="
                  block truncate
                  font-serif text-[13px]
                  font-medium
                  tracking-[0.18em]
                  text-[#5A3E2B]
                  sm:text-[15px]
                  sm:tracking-[0.22em]
                "
              >
                SIGNATURE
              </span>

              <span
                className="
                  mt-[5px] block truncate
                  text-[7px] font-semibold
                  tracking-[0.22em]
                  text-[#87A96B]
                  sm:text-[9px]
                  sm:tracking-[0.28em]
                "
              >
                SPACE INTERIO
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex"
          >
            <ul className="flex items-center gap-5 2xl:gap-7">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className="
                      group relative block py-2
                      text-[10px] 2xl:text-[11px]
                      font-semibold uppercase
                      tracking-[0.10em]
                      text-[#5A3E2B]/75
                      transition-all duration-300
                      hover:text-[#87A96B]
                    "
                  >
                    {item.name}

                    <span
                      className="
                        absolute bottom-0 left-1/2
                        h-[1.5px] w-0
                        -translate-x-1/2
                        bg-[#D5851F]
                        transition-all duration-300
                        group-hover:w-full
                      "
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* DESKTOP CALL BUTTON */}
          <a
            href="tel:+917340369704"
            aria-label="Call Signature Space Interio"
            className="
              hidden xl:flex
              items-center gap-2
              rounded-full
              border border-[#5A3E2B]
              bg-[#5A3E2B]
              px-4 2xl:px-5 py-3
              text-[9px] 2xl:text-[10px]
              font-bold uppercase
              tracking-[0.10em]
              text-[#F7F4EA]
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#87A96B]
              hover:bg-[#87A96B]
              hover:text-white
            "
          >
            <span>Call Now</span>
            <span className="text-[#D5851F]">↗</span>
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-[42px] w-[42px]
              shrink-0 items-center justify-center
              rounded-full
              border border-[#5A3E2B]/20
              bg-white/50
              transition-all duration-300
              hover:border-[#87A96B]
              xl:hidden
            "
          >
            <div className="relative h-5 w-5">
              <span
                className={`
                  absolute left-0 block h-[1.5px] w-5
                  bg-[#5A3E2B]
                  transition-all duration-300
                  ${
                    menuOpen
                      ? "top-[9px] rotate-45"
                      : "top-[5px]"
                  }
                `}
              />

              <span
                className={`
                  absolute left-0 block h-[1.5px] w-5
                  bg-[#5A3E2B]
                  transition-all duration-300
                  ${
                    menuOpen
                      ? "top-[9px] -rotate-45"
                      : "top-[13px]"
                  }
                `}
              />
            </div>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          id="mobile-navigation"
          className={`
            mt-2 overflow-hidden
            rounded-[22px]
            border border-[#5A3E2B]/10
            bg-[#F7F4EA]/95
            shadow-[0_18px_45px_rgba(90,62,43,0.12)]
            backdrop-blur-2xl
            transition-all duration-500
            xl:hidden
            ${
              menuOpen
                ? "max-h-[650px] translate-y-0 opacity-100"
                : "max-h-0 -translate-y-2 border-transparent opacity-0"
            }
          `}
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col px-5 py-3">

              {navItems.map((item, index) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    onClick={() => setMenuOpen(false)}
                    className="
                      flex items-center justify-between
                      border-b border-[#5A3E2B]/10
                      py-4
                      text-[11px] font-semibold
                      uppercase tracking-[0.14em]
                      text-[#5A3E2B]/80
                      transition-all duration-300
                      hover:pl-2
                      hover:text-[#87A96B]
                    "
                  >
                    <span>{item.name}</span>

                    <span className="text-[10px] font-bold tracking-wider text-[#D5851F]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}

              {/* MOBILE CALL BUTTON */}
              <li>
                <a
                  href="tel:+917340369704"
                  onClick={() => setMenuOpen(false)}
                  className="
                    mt-5 flex items-center
                    justify-center gap-2
                    rounded-full
                    bg-[#5A3E2B]
                    px-5 py-4
                    text-[10px] font-bold
                    uppercase tracking-[0.15em]
                    text-[#F7F4EA]
                    transition-all duration-300
                    hover:bg-[#87A96B]
                  "
                >
                  <span>Call Now</span>
                  <span className="text-[#D5851F]">↗</span>
                </a>
              </li>

            </ul>
          </nav>
        </div>

      </div>
    </header>
  );
}
