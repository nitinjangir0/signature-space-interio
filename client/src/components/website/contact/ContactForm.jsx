
"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "917340369704";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*New Project Enquiry*
*Signature Space Interio*

*Name:* ${formData.name.trim()}
*Phone:* ${formData.phone.trim()}
*Email:* ${formData.email.trim()}
*Interested In:* ${formData.service}

*Project Details:*
${formData.message.trim()}
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full border border-[#C9BBA8] bg-[#FAF8F3] px-3 py-2.5 text-[12px] text-[#38342F] outline-none transition-all placeholder:text-[#8B8175] focus:border-[#A18B70] focus:bg-white focus:ring-2 focus:ring-[#A18B70]/10 sm:text-[13px]";

  const labelClass =
    "mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5F574E] sm:text-[11px]";

  return (
    <section
      id="contact-form"
      className="bg-[#DED5C8] px-4 py-10 text-[#38342F] sm:px-7 sm:py-12 lg:px-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        {/* Left Content */}
        <div className="lg:sticky lg:top-28">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8D7459] sm:text-[10px]">
            Start A Conversation
          </span>

          <h2 className="mt-2 max-w-md font-serif text-[27px] leading-[1.2] sm:text-3xl lg:text-[40px]">
            Tell us about your
            <span className="block text-[#A18B70]">
              dream space.
            </span>
          </h2>

          <p className="mt-3 max-w-sm text-[12px] leading-[1.75] text-[#5F574E] sm:text-[13px]">
            Share a few details about your project. Our team will
            understand your requirements and help you take the next step.
          </p>

          <div className="mt-5 border-l-2 border-[#A18B70] pl-3">
            <p className="font-serif text-[15px] italic text-[#5F574E] sm:text-base">
              Every beautiful space begins with an idea.
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="relative">
          {/* 3D Back Layer */}
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-[#A18B70]/50 bg-[#C9BBA8] sm:translate-x-2 sm:translate-y-2" />

          <div className="relative border border-[#BFAF9B] bg-[#F4F1EA] p-4 shadow-[0_8px_24px_rgba(56,52,47,0.10)] sm:p-6 lg:p-8">
            {/* Form Heading */}
            <div className="mb-5 border-b border-[#DED5C8] pb-4">
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A18B70]">
                Project Enquiry
              </span>

              <h3 className="mt-1 font-serif text-[21px] sm:text-2xl">
                Let's get started.
              </h3>

              <p className="mt-1 text-[11px] text-[#71695F] sm:text-xs">
                Fill in the details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name & Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label htmlFor="name" className={labelClass}>
                    Your Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Your number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className={labelClass}>
                  Interested In *
                </label>

                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select a service</option>
                  <option value="Residential Interiors">
                    Residential Interiors
                  </option>
                  <option value="Luxury Villa Interiors">
                    Luxury Villa Interiors
                  </option>
                  <option value="Commercial Interiors">
                    Commercial Interiors
                  </option>
                  <option value="Modular Kitchen">
                    Modular Kitchen
                  </option>
                  <option value="Bedroom Interiors">
                    Bedroom Interiors
                  </option>
                  <option value="3D Visualization">
                    3D Visualization
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={labelClass}>
                  Tell Us About Your Project *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={3}
                  placeholder="Describe your project, space or design requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-3 border border-[#38342F] bg-[#38342F] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4F1EA] shadow-[0_4px_0_#A18B70] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_2px_0_#A18B70] active:translate-y-1 active:shadow-none sm:text-[11px]"
              >
                Send Your Enquiry
                <span className="text-sm">↗</span>
              </button>

              <p className="text-center text-[10px] leading-relaxed text-[#71695F]">
                Your enquiry will open in WhatsApp. Please press Send to
                share your project details with us.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
