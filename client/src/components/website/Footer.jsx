
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
  { label: "About Us", href: "/about" },
];

const services = [
  "Residential Interiors",
  "Luxury Villa Interiors",
  "Commercial Interiors",
  "Modular Kitchen",
  "Space Planning",
  "3D Visualization",
];

const instagramUrl =
  "https://www.instagram.com/signaturespace.interio/";

const email = "signature.spaceinterior04@gmail.com";

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="0.5" fill="currentColor" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#66594D] bg-[#302B26] text-[#F4F1EA]">

      <div className="mx-auto max-w-7xl px-5 pt-7 sm:px-8 sm:pt-9 lg:px-14">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-[#66594D]/70 pb-7 md:grid-cols-4 md:gap-8 lg:gap-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">

            <Link href="/" className="inline-block">
              <h2 className="font-serif text-[22px] font-medium tracking-[0.08em] text-[#F4F1EA]">
                SIGNATURE
              </h2>

              <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.27em] text-[#C0A98C]">
                Space Interio
              </p>
            </Link>

            <p className="mt-3 max-w-[245px] text-[10px] leading-[1.7] text-[#C5BBB0] sm:text-[11px]">
              Thoughtfully designed interiors that bring together
              timeless aesthetics, comfort and functionality.
            </p>

            {/* Instagram */}
            <div className="mt-4">
              <p className="mb-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#C0A98C]">
                Follow Our Journey
              </p>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Signature Space Interio on Instagram"
                className="group inline-flex items-center gap-2.5 border border-[#66594D] px-2.5 py-2 transition-colors duration-200 hover:border-[#C0A98C] hover:bg-[#403831]"
              >
                <span className="flex h-7 w-7 items-center justify-center border border-[#66594D] text-[#C0A98C] transition-colors group-hover:border-[#C0A98C]">
                  <InstagramIcon />
                </span>

                <span className="text-[9px] font-medium text-[#D4CCC2] transition-colors group-hover:text-white sm:text-[10px]">
                  @signaturespace.interio
                </span>

                <span className="text-[#C0A98C]">
                  <ExternalIcon />
                </span>
              </a>
            </div>

          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#F4F1EA] sm:text-[10px]">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[10px] text-[#C5BBB0] transition-colors hover:text-[#C0A98C] sm:text-[11px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#F4F1EA] sm:text-[10px]">
              Our Services
            </h3>

            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="inline-block text-[10px] leading-[1.5] text-[#C5BBB0] transition-colors hover:text-[#C0A98C] sm:text-[11px]"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#F4F1EA] sm:text-[10px]">
              Get In Touch
            </h3>

            <div className="space-y-3">

              {/* Phone */}
              <div>
                <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#C0A98C]">
                  Phone
                </p>

                <a
                  href="tel:+917340369704"
                  className="text-[10px] text-[#C5BBB0] transition-colors hover:text-white sm:text-[11px]"
                >
                  +91 73403 69704
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#C0A98C]">
                  Email
                </p>

                <a
                  href={`mailto:${email}`}
                  className="break-all text-[10px] leading-[1.6] text-[#C5BBB0] transition-colors hover:text-white sm:text-[11px]"
                >
                  {email}
                </a>
              </div>

              {/* Location */}
              <div>
                <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#C0A98C]">
                  Location
                </p>

                <p className="text-[10px] leading-[1.6] text-[#C5BBB0] sm:text-[11px]">
                  Jaipur, Rajasthan, India
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Project CTA */}
        <div className="flex flex-col gap-3 border-b border-[#66594D]/70 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-5">

          <div>
            <h3 className="font-serif text-[19px] font-medium leading-tight text-[#F4F1EA] sm:text-[22px]">
              Let's create something meaningful.
            </h3>

            <p className="mt-1 text-[10px] leading-[1.6] text-[#C5BBB0] sm:text-[11px]">
              Have a space in mind? Let's bring your vision to life.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex min-h-9 w-fit shrink-0 items-center gap-3 bg-[#C0A98C] px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#302B26] transition-colors duration-200 hover:bg-[#D2BEA3] sm:text-[9px]"
          >
            Start a Project

            <ExternalIcon />
          </Link>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-2 py-3.5 text-[9px] text-[#B9AEA2] sm:flex-row sm:items-center sm:justify-between sm:gap-3">

          <p className="leading-[1.6]">
            © {currentYear} Signature Space Interio. All rights reserved.
          </p>

          <p className="leading-[1.6]">
            Designed & Developed by{" "}
            <span className="font-semibold text-[#F4F1EA]">
              Nitin Jangir
            </span>
          </p>

        </div>

      </div>
    </footer>
  );
}
