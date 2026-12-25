
import Link from "next/link";

const contactDetails = [
  {
    number: "01",
    title: "Call Us",
    value: "+91 XXXXX XXXXX",
    description: "Let's discuss your project.",
    href: "tel:+91XXXXXXXXXX",
    action: "Call Now",
  },
  {
    number: "02",
    title: "Email Us",
    value: "hello@signaturespaceinterio.com",
    description: "Send us your design enquiry.",
    href: "mailto:hello@signaturespaceinterio.com",
    action: "Send Email",
  },
  {
    number: "03",
    title: "Visit Us",
    value: "Jaipur, Rajasthan",
    description: "Let's meet and discuss your space.",
    href: null,
    action: "Studio Location",
  },
  {
    number: "04",
    title: "Working Hours",
    value: "Mon – Sat",
    description: "10:00 AM – 6:00 PM",
    href: null,
    action: "Available Hours",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-[#F4F1EA] px-4 py-10 text-[#38342F] sm:px-7 sm:py-12 lg:px-12 lg:py-14">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-6 max-w-lg sm:mb-8">
          <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#A18B70] sm:text-[10px]">
            Contact Information
          </span>

          <h2 className="mt-2 font-serif text-[26px] leading-[1.2] sm:text-3xl lg:text-4xl">
            We'd love to
            <span className="text-[#A18B70]"> hear from you.</span>
          </h2>

          <p className="mt-2 text-[11px] leading-[1.7] text-[#5F574E] sm:text-[13px]">
            Reach out to us through any of the following channels.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {contactDetails.map((item) => (
            <div
              key={item.number}
              className="group relative min-w-0 border border-[#BFAF9B] bg-[#FAF8F3] p-3 shadow-[0_3px_0_#DED5C8] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_12px_rgba(56,52,47,0.10)] sm:p-4 lg:p-5"
            >
              {/* Number */}
              <span className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full border border-[#A18B70] bg-[#DED5C8] px-1.5 text-[9px] font-bold leading-none tabular-nums text-[#38342F]">
                {item.number}
              </span>

              <h3 className="mt-3 font-serif text-[15px] font-medium leading-[1.3] sm:text-lg lg:text-xl">
                {item.title}
              </h3>

              <p className="mt-1.5 break-words text-[11px] font-semibold leading-[1.5] text-[#38342F] sm:text-xs">
                {item.value}
              </p>

              <p className="mt-1 text-[10px] leading-[1.6] text-[#5F574E] sm:text-[11px]">
                {item.description}
              </p>

              {item.href ? (
                <Link
                  href={item.href}
                  className="mt-3 inline-flex items-center gap-1 border-b border-[#A18B70] pb-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#795E43] transition-colors hover:text-[#38342F] sm:text-[10px]"
                >
                  {item.action}
                  <span>↗</span>
                </Link>
              ) : (
                <span className="mt-3 inline-flex text-[9px] font-semibold uppercase tracking-[0.1em] text-[#795E43] sm:text-[10px]">
                  {item.action}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
