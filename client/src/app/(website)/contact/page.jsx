
"use client";

import { useState } from "react";

const services = [
  "Residential Interiors",
  "Luxury Villa Interiors",
  "Commercial Interiors",
  "Modular Kitchen",
  "Bedroom Interiors",
  "3D Interior Visualization",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Signature Space Interio!

I would like to discuss my interior design project.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}
Service: ${formData.service}
Estimated Budget: ${formData.budget || "Not decided"}

Project Details:
${formData.message}

Looking forward to hearing from you.
    `;

    const whatsappURL = `https://wa.me/917340369704?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-[#F7F4EA] text-[#5A3E2B] overflow-hidden">

      {/* ================= HERO SECTION ================= */}

      <section className="relative pt-36 pb-16 px-6 md:px-12 lg:px-20">

        <div className="absolute top-16 right-0 w-72 h-72 bg-[#87A96B]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">

          <p className="text-[#D5851F] uppercase tracking-[0.35em] text-xs font-semibold mb-6">
            Let's Create Something Beautiful
          </p>

          <div className="grid lg:grid-cols-2 gap-10 items-end">

            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.08] tracking-tight">
                Let's Talk

                <span className="block italic text-[#87A96B]">
                  About Your
                </span>

                Space.
              </h1>
            </div>

            <div className="lg:pl-16 pb-3">

              <p className="text-base md:text-xl leading-relaxed text-[#5A3E2B]/75 max-w-lg">
                Every beautiful space begins with a conversation.
                Tell us about your vision, and let's bring it to life
                with thoughtful design and timeless elegance.
              </p>

              <div className="mt-7 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-[#D5851F]" />

                <span className="text-xs uppercase tracking-[0.25em]">
                  Signature Space Interio
                </span>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ================= CONTACT SECTION ================= */}

      <section className="px-6 md:px-12 lg:px-20 pb-24">

        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center">

          {/* LEFT CONTACT DETAILS */}

          <div className="bg-[#87A96B]/15 rounded-2xl p-7 md:p-10 lg:min-h-[590px] flex flex-col justify-between">

            <div>

              <p className="text-xs uppercase tracking-[0.3em] text-[#D5851F] mb-5">
                Get In Touch
              </p>

              <h2 className="text-3xl md:text-4xl font-light leading-snug mb-5">
                We'd Love To

                <span className="block italic">
                  Hear From You.
                </span>
              </h2>

              <p className="text-sm md:text-base text-[#5A3E2B]/75 leading-relaxed max-w-md">
                Have a new home, renovation or commercial project in mind?
                Connect with our team and let's discuss your ideas.
              </p>

            </div>


            {/* CONTACT INFORMATION */}

            <div className="mt-12 space-y-7">

              {/* PHONE */}

              <div className="border-b border-[#5A3E2B]/20 pb-5">

                <p className="text-[10px] uppercase tracking-[0.25em] text-[#5A3E2B]/60 mb-3">
                  Call Us
                </p>

                <a
                  href="tel:+917340369704"
                  className="text-xl md:text-2xl hover:text-[#D5851F] transition-colors"
                >
                  +91 73403 69704
                </a>

              </div>


              {/* WHATSAPP */}

              <div className="border-b border-[#5A3E2B]/20 pb-5">

                <p className="text-[10px] uppercase tracking-[0.25em] text-[#5A3E2B]/60 mb-3">
                  WhatsApp
                </p>

                <a
                  href="https://wa.me/917340369704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl md:text-2xl hover:text-[#D5851F] transition-colors"
                >
                  Start a Conversation ↗
                </a>

              </div>


              {/* LOCATION */}

              <div>

                <p className="text-[10px] uppercase tracking-[0.25em] text-[#5A3E2B]/60 mb-3">
                  Location
                </p>

                <p className="text-xl md:text-2xl">
                  Jaipur, Rajasthan, India
                </p>

              </div>

            </div>


            <div className="mt-10 pt-6 border-t border-[#5A3E2B]/20">

              <p className="text-sm italic text-[#5A3E2B]/70">
                Thoughtful spaces. Timeless living.
              </p>

            </div>

          </div>


          {/* ================= COMPACT 3D FORM ================= */}

          <div
            className="relative w-full max-w-[520px] mx-auto"
            style={{ perspective: "1200px" }}
          >

            {/* 3D BACK LAYER */}

            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#87A96B]/40" />


            {/* FORM CARD */}

            <div className="relative rounded-2xl border border-white/80 bg-[#F7F4EA] p-6 md:p-8 shadow-[0_20px_50px_rgba(90,62,43,0.16),0_5px_12px_rgba(90,62,43,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(90,62,43,0.22)]">

              {/* FORM HEADER */}

              <div className="flex items-center justify-between mb-5">

                <div>

                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#D5851F] mb-2">
                    Project Enquiry
                  </p>

                  <h2 className="text-2xl md:text-3xl font-light">
                    Let's Create

                    <span className="block italic text-[#87A96B]">
                      Something Beautiful.
                    </span>
                  </h2>

                </div>

                <div className="w-11 h-11 rounded-full bg-[#87A96B]/20 flex items-center justify-center text-[#5A3E2B] text-xl">
                  ↗
                </div>

              </div>


              <p className="text-xs text-[#5A3E2B]/65 mb-6">
                Share your requirements and let's discuss your dream space.
              </p>


              <form onSubmit={handleSubmit} className="space-y-4">

                {/* NAME + PHONE */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  <div>

                    <label className="block text-[10px] uppercase tracking-wider mb-2">
                      Your Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full rounded-lg bg-white/70 border border-[#5A3E2B]/15 px-3 py-3 text-sm outline-none focus:border-[#87A96B] focus:ring-2 focus:ring-[#87A96B]/20 transition-all"
                    />

                  </div>


                  <div>

                    <label className="block text-[10px] uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      required
                      pattern="[0-9+\-\s()]{10,16}"
                      title="Please enter a valid phone number"
                      className="w-full rounded-lg bg-white/70 border border-[#5A3E2B]/15 px-3 py-3 text-sm outline-none focus:border-[#87A96B] focus:ring-2 focus:ring-[#87A96B]/20 transition-all"
                    />

                  </div>

                </div>


                {/* EMAIL */}

                <div>

                  <label className="block text-[10px] uppercase tracking-wider mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    className="w-full rounded-lg bg-white/70 border border-[#5A3E2B]/15 px-3 py-3 text-sm outline-none focus:border-[#87A96B] focus:ring-2 focus:ring-[#87A96B]/20 transition-all"
                  />

                </div>


                {/* SERVICE + BUDGET */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  <div>

                    <label className="block text-[10px] uppercase tracking-wider mb-2">
                      Service *
                    </label>

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg bg-white/70 border border-[#5A3E2B]/15 px-2 py-3 text-xs outline-none focus:border-[#87A96B] text-[#5A3E2B]"
                    >

                      <option value="">
                        Select service
                      </option>

                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}

                    </select>

                  </div>


                  <div>

                    <label className="block text-[10px] uppercase tracking-wider mb-2">
                      Budget
                    </label>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-white/70 border border-[#5A3E2B]/15 px-2 py-3 text-xs outline-none focus:border-[#87A96B] text-[#5A3E2B]"
                    >

                      <option value="">
                        Select budget
                      </option>

                      <option value="Under ₹5 Lakhs">
                        Under ₹5 Lakhs
                      </option>

                      <option value="₹5–10 Lakhs">
                        ₹5–10 Lakhs
                      </option>

                      <option value="₹10–20 Lakhs">
                        ₹10–20 Lakhs
                      </option>

                      <option value="₹20 Lakhs+">
                        ₹20 Lakhs+
                      </option>

                      <option value="Not Decided">
                        Not Decided
                      </option>

                    </select>

                  </div>

                </div>


                {/* MESSAGE */}

                <div>

                  <label className="block text-[10px] uppercase tracking-wider mb-2">
                    Project Details *
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={3}
                    required
                    className="w-full rounded-lg bg-white/70 border border-[#5A3E2B]/15 px-3 py-3 text-sm outline-none focus:border-[#87A96B] focus:ring-2 focus:ring-[#87A96B]/20 resize-none transition-all"
                  />

                </div>


                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="group w-full flex items-center justify-between rounded-lg bg-[#5A3E2B] text-[#F7F4EA] px-5 py-4 shadow-[0_5px_0_#3e2b1f] hover:bg-[#87A96B] hover:text-[#5A3E2B] hover:shadow-[0_3px_0_#66844f] hover:translate-y-[2px] active:translate-y-[5px] active:shadow-none transition-all duration-300"
                >

                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                    Send Enquiry on WhatsApp
                  </span>

                  <span className="text-xl group-hover:translate-x-1 transition-transform">
                    →
                  </span>

                </button>


                <p className="text-[10px] text-center text-[#5A3E2B]/55">
                  Your enquiry will open directly in WhatsApp.
                </p>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* ================= BOTTOM CTA ================= */}

      <section className="bg-[#5A3E2B] text-[#F7F4EA] px-6 md:px-12 py-20">

        <div className="max-w-5xl mx-auto text-center">

          <p className="text-xs uppercase tracking-[0.35em] text-[#D5851F] mb-6">
            Your Dream Space Starts Here
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">

            Let's Design A Space

            <span className="block italic text-[#87A96B]">
              That Feels Like You.
            </span>

          </h2>

          <p className="mt-6 text-[#F7F4EA]/70 max-w-xl mx-auto leading-relaxed">
            From the first idea to the final detail, let's create
            something meaningful together.
          </p>

          <a
            href="https://wa.me/917340369704"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-10 bg-[#D5851F] text-[#5A3E2B] px-9 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#F7F4EA] transition-colors"
          >
            Let's Connect ↗
          </a>

        </div>

      </section>

    </main>
  );
}
