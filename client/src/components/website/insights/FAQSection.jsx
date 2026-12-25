
"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    number: "01",
    question: "How do I start my interior design project?",
    answer:
      "You can start by contacting our team and sharing your requirements, ideas and budget. We will discuss your vision, understand your space and guide you through the next steps.",
  },
  {
    number: "02",
    question: "Do you provide 3D designs before execution?",
    answer:
      "Yes. We provide 3D visualisations to help you understand the proposed layout, colours, materials and overall look of your space before execution begins.",
  },
  {
    number: "03",
    question: "Do you work on residential and commercial projects?",
    answer:
      "Yes. We work on residential homes, luxury villas, apartments and commercial spaces, creating designs according to the functional and aesthetic needs of each project.",
  },
  {
    number: "04",
    question: "Can I customise the design according to my budget?",
    answer:
      "Absolutely. We consider your budget, priorities and requirements while selecting suitable layouts, materials and finishes to create a balanced design.",
  },
  {
    number: "05",
    question: "How long does an interior design project take?",
    answer:
      "The timeline depends on the size, complexity and scope of the project. After understanding your requirements, we can provide a more suitable project timeline.",
  },
  {
    number: "06",
    question: "Do you provide complete project execution?",
    answer:
      "We offer design support and project execution assistance depending on the project scope. Contact us to discuss the services required for your space.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section className="bg-[#F4F1EA] px-4 py-8 text-[#38342F] sm:px-8 sm:py-11 lg:px-14 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">

        {/* Left Content */}
        <div>
          <div className="mb-2.5 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#A18B70]" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#A18B70] sm:text-[10px]">
              Good To Know
            </span>
          </div>

          <h2 className="max-w-sm font-serif text-[25px] font-medium leading-[1.2] sm:text-[31px] lg:text-[38px]">
            Frequently Asked
            <span className="block text-[#A18B70]">
              Questions.
            </span>
          </h2>

          <p className="mt-2.5 max-w-sm text-[11px] leading-[1.75] text-[#71695F] sm:text-xs">
            Find answers to common questions about our interior design
            services, process and project planning.
          </p>

          {/* Contact Card */}
          <div className="mt-4 border border-[#DED5C8] bg-[#FAF8F3] p-3.5 shadow-[0_3px_0_#DED5C8] sm:mt-5 sm:p-4">
            <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#A18B70] sm:text-[9px]">
              Still Have Questions?
            </span>

            <h3 className="mt-1.5 font-serif text-[17px] font-medium leading-tight sm:text-lg">
              Let's talk about your space.
            </h3>

            <p className="mt-1.5 max-w-sm text-[10px] leading-[1.7] text-[#71695F] sm:text-[11px]">
              Share your ideas with our team and take the first step
              towards a thoughtfully designed space.
            </p>

            <Link
              href="/contact"
              className="mt-3 inline-flex min-h-8 items-center gap-2 border-b border-[#A18B70] pb-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-[#38342F] transition-colors hover:text-[#A18B70] sm:text-[9px]"
            >
              Contact Our Team
              <span className="text-xs">↗</span>
            </Link>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="border-t border-[#C9BBA8]">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.number}
                className="border-b border-[#C9BBA8]"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.number}`}
                  className="flex w-full items-center gap-2.5 py-3.5 text-left sm:gap-4 sm:py-4"
                >
                  <span className="w-5 shrink-0 text-[8px] font-semibold tracking-[0.08em] text-[#A18B70] sm:w-6 sm:text-[9px]">
                    {faq.number}
                  </span>

                  <span
                    className={`flex-1 font-serif text-[13px] font-medium leading-[1.45] transition-colors sm:text-[15px] lg:text-base ${
                      isOpen ? "text-[#A18B70]" : "text-[#38342F]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center border text-sm transition-all duration-200 sm:h-7 sm:w-7 ${
                      isOpen
                        ? "rotate-45 border-[#A18B70] bg-[#A18B70] text-white"
                        : "border-[#C9BBA8] text-[#38342F]"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  id={`faq-answer-${faq.number}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-3 pl-[30px] pr-8 text-[10px] leading-[1.75] text-[#71695F] sm:pb-4 sm:pl-10 sm:text-[11px] sm:leading-[1.8]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
