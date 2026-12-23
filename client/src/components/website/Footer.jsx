
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Residential Interiors",
  "Commercial Interiors",
  "Space Planning",
  "3D Visualization",
  "Furniture Design",
  "Turnkey Projects",
];

const socialLinks = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/" },
  { label: "Facebook", short: "FB", href: "https://www.facebook.com/" },
  { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com/" },
];

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-[#A18B70]/50 bg-[#F4F1EA] text-[#38342F]">

      <div className="mx-auto max-w-7xl px-5 pt-7 pb-8 sm:px-8 lg:px-14">

        {/* Main footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-b border-[#DED5C8] pb-10 md:grid-cols-4 md:gap-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">

            <Link href="/" className="inline-block">
              <h2 className="font-serif text-xl tracking-[0.13em]">
                SIGNATURE
              </h2>

              <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[#A18B70]">
                Space Interio
              </p>
            </Link>

            <p className="mt-4 max-w-[240px] text-xs leading-6 text-[#71695F]">
              Creating thoughtful interiors where timeless design,
              comfort and functionality come together.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center border border-[#DED5C8] text-[9px] text-[#71695F] transition-colors hover:border-[#38342F] hover:bg-[#38342F] hover:text-[#F4F1EA]"
                >
                  {social.short}
                </a>
              ))}
            </div>

          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em]">
              Explore
            </h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs text-[#71695F] transition-colors hover:text-[#A18B70]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em]">
              Services
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-xs text-[#71695F]"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em]">
              Get In Touch
            </h3>

            <div className="space-y-4 text-xs text-[#71695F]">

              <div>
                <p className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[#A18B70]">
                  Phone
                </p>

                <a
                  href="tel:+917340369704"
                  className="transition-colors hover:text-[#38342F]"
                >
                  +91 73403 693704
                </a>
              </div>

              <div>
                <p className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[#A18B70]">
                  Email
                </p>

                <a
                  href="mailto:hello@signatureinterio.com"
                  className="break-all transition-colors hover:text-[#38342F]"
                >
                  hello@signatureinterio.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[#A18B70]">
                  Studio
                </p>

                <p className="leading-5">
                  Jaipur, Rajasthan, India
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Project CTA */}
        <div className="flex flex-col gap-4 border-b border-[#DED5C8] py-7 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h3 className="font-serif text-2xl sm:text-[27px]">
              Let's create something meaningful.
            </h3>

            <p className="mt-1 text-xs text-[#71695F]">
              Have a space in mind? Let's bring your vision to life.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 border border-[#38342F] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.13em] transition-colors hover:bg-[#38342F] hover:text-[#F4F1EA]"
          >
            Start a Project
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>

        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-3 pt-5 text-[10px] text-[#8B8176] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Signature Space Interio.
            All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#38342F]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-[#38342F]"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
