// app/components/kumbhak/KumbhakFAQ.tsx


// app/components/resources_page/KumbhakFAQSection.tsx

"use client";

import { useState } from "react";
import Link from "next/link";
import { LuPlus, LuMinus, LuArrowRight } from "react-icons/lu";

const kumbhakFaqs = [
  {
    question: "What is Kumbhak-based training?",
    answer:
      "Kumbhak-based training on this site refers to guided breath-hold practice taught in a structured and supervised learning format. The emphasis here is on disciplined practice, capacity-building, and learning how to work with attention, rhythm, and internal steadiness.",
  },
  {
    question: "How does this approach work?",
    answer:
      "The practice uses breath-hold methods as a deliberate training trigger. In practical terms, learners are guided through a method, given a progression, and supported in building familiarity, consistency, and comfort over time rather than treating it like a casual breathing exercise.",
  },
  {
    question:
      "Is this the same as general breathing exercises, pranayama, or anulom vilom?",
    answer:
      "Not exactly. This site presents Kumbhak as a distinct breath-hold practice format. Some visitors may already have experience with yoga or other breath practices, but the teaching here is framed as a focused learning method with its own objectives, pacing, and guidance structure.",
  },
  {
    question: "Do I need prior yoga experience to join?",
    answer:
      "No prior yoga background is required. The learning is intended to be approachable for beginners as well as for people who already have experience with contemplative or movement-based practices.",
  },
  {
    question: "Can I join if I have never done any formal practice before?",
    answer:
      "Yes. The current structure is built to support first-time learners. The emphasis is on clear instruction, gradual learning, and a pace that can be understood and followed without requiring advanced prior training.",
  },
  {
    question: "How much time should I expect to commit?",
    answer:
      "Time commitment can vary by learning format and individual pace. In general, learners should expect a regular rhythm of guided sessions plus a short daily or near-daily practice routine if they want continuity and better learning retention.",
  },
  {
    question: "Can I continue my existing practices alongside this?",
    answer:
      "Often yes, but the right combination depends on what you are already doing and how demanding your current routine is. If you already follow another practice, the safest route is to mention it before joining so the guidance can stay coherent.",
  },
  {
    question: "Is this a medical treatment or substitute for healthcare?",
    answer:
      "No. This website presents the work as guided training, structured practice, learning support, and mentoring. It should not be understood as medical diagnosis, emergency support, or a substitute for professional healthcare.",
  },
];

export default function KumbhakFAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-background py-14 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-label mb-1.5 font-medium uppercase tracking-[0.25em] text-primary">
              Common Questions
            </p>
            <h2 className="font-serif text-xl font-medium tracking-tight text-text md:text-2xl">
              About Kumbhak-Based Training
            </h2>
          </div>

          
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-2">
          {kumbhakFaqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-[var(--radius-sm)] border border-border bg-background transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`kumbhak-faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-surface-hover sm:px-5"
                >
                  <span className="text-[13px] font-medium text-text md:text-sm">
                    {faq.question}
                  </span>

                  <span className="shrink-0 text-primary">
                    {isOpen ? (
                      <LuMinus size={16} strokeWidth={1.7} />
                    ) : (
                      <LuPlus size={16} strokeWidth={1.7} />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  id={`kumbhak-faq-answer-${index}`}
                  role="region"
                  aria-label={faq.question}
                  hidden={!isOpen}
                >
                  <div className="border-t border-border-light bg-surface/60 px-4 py-3.5 sm:px-5">
                    <p className="max-w-3xl text-xs leading-6 text-text-secondary md:text-sm">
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
