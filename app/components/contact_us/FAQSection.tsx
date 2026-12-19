// app/components/contact_us/FAQSection.tsx

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LuPlus,
  LuMinus,
  LuArrowRight,
} from "react-icons/lu";

const faqs = [
  {
    question: "How do I book a session?",
    answer:
      "You can book a session by exploring our available programs and selecting the session that suits your needs. Follow the booking instructions to confirm your appointment.",
  },
  {
    question: "Are sessions available online?",
    answer:
      "Yes, selected sessions are available online, allowing you to participate from the comfort of your home. Check the individual session details for availability.",
  },
  {
    question: "Do I need prior experience in breathwork?",
    answer:
      "Not at all. Our sessions are designed for beginners as well as experienced practitioners. You will be guided through every step at your own pace.",
  },
  {
    question: "Can I attend a group session?",
    answer:
      "Yes, we offer group sessions where you can experience guided practices together. Visit our sessions page to explore upcoming group programs.",
  },
  {
    question: "What should I prepare for a session?",
    answer:
      "Find a quiet and comfortable space, wear loose-fitting clothes, and keep a yoga mat or cushion nearby. Arrive with an open mind and allow yourself to relax.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#faf9f0] py-14 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-medium tracking-tight text-[#183b35] md:text-2xl">
            Frequently Asked Questions
          </h2>

          
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-1.5">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-md border border-[#deded4] bg-[#faf9f0] transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-3 py-2.5 text-left transition-colors hover:bg-[#f2f1e7] sm:px-4"
                >
                  <span className="text-[13px] font-normal text-[#253c37] md:text-sm">
                    {faq.question}
                  </span>

                  <span className="shrink-0 text-[#183b35]">
                    {isOpen ? (
                      <LuMinus size={16} strokeWidth={1.7} />
                    ) : (
                      <LuPlus size={16} strokeWidth={1.7} />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-label={faq.question}
                  hidden={!isOpen}
                >
                  <div className="border-t border-[#e5e4da] px-3 py-3 sm:px-4">
                    <p className="max-w-3xl text-xs leading-6 text-[#68756d] md:text-sm">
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
