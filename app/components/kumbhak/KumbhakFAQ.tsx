// app/components/kumbhak/KumbhakFAQ.tsx
"use client";

import { useState } from "react";
import { LuPlus, LuMinus } from "react-icons/lu";

interface FaqItem {
  question: string;
  answer: string;
  note?: string;
}

const kumbhakFaqs: FaqItem[] = [
  {
    question: "What is Kumbhak Therapy?",
    answer:
      "Kumbhak Therapy is a therapeutic system of structured breath retention (Kumbhak), revived by Swamy Srii RajVibhu. Rather than being simply a relaxation exercise, Kumbhak trains the human body's core ability to hold internal pressure, withstand strain, and strengthen Prana Shakti (life force), enabling organs to function and heal naturally.",
  },
  {
    question: "Is Kumbhak a yogic practice?",
    answer:
      "Traditionally, Kumbhak is the breath-retention stage of ancient Hatha Yoga. However, Swamy Srii RajVibhu teaches that Kumbhak is even more fundamental than modern yoga routines. It is a core biological and Ayurvedic mechanism (often called the \"King of Ayurveda\") that every body relies on for survival, stamina and internal repair.",
  },
  {
    question:
      "Is Kumbhak Therapy the same as Anulom Vilom or general Pranayama?",
    answer:
      "No. While Anulom Vilom and general Pranayama focus on continuous breathing rhythms to calm the mind and balance the nervous system, Kumbhak Therapy focuses specifically on breath retention (holding the breath in fullness or emptiness) to build internal strength and restore organ resilience.",
  },
  {
    question: "Is Kumbhak safe, or can it cause harm?",
    answer:
      "When practised progressively and within the body's natural threshold, Kumbhak is safe and free of side effects. Harm or discomfort can occur if you force your breath beyond your limits or practise aggressively without guidance.",
    note: "Children under 16 should not practise Kumbhak. Anyone managing a serious medical condition should consult their physician before starting.",
  },
  {
    question: "Are there any side effects of Kumbhak Therapy?",
    answer:
      "The body's own effort-making mechanism cannot have side effects; it is meant to strengthen you. However, the practice must be done according to your individual strength and capacity. It is important to start gradually and build your strength over time. This is what we take care of during the classes.",
  },
  {
    question: "Do I need prior yoga or meditation experience to begin?",
    answer:
      "No prior experience is required. Since Kumbhak is tailored to your body's current capacity and comfort level, beginners can start with gentle, step-by-step guidance.",
  },
  {
    question: "Do I need any equipment to practise Kumbhak Therapy?",
    answer:
      "No specialised equipment is required. The practice is generally taught in a comfortable and suitable space where you can sit and follow the instructions. Any specific requirements will be explained during the learning sessions.",
  },
  {
    question:
      "Does Kumbhak Therapy involve complex body postures or physical exercises?",
    answer:
      "The programme primarily focuses on guided breathing and breath-retention techniques rather than complex physical postures or strenuous exercises.",
  },
  {
    question:
      "Does Kumbhak Therapy require me to stop other wellness practices, yoga or meditation?",
    answer:
      "There are no restrictions on continuing other wellness practices, yoga or meditation.",
  },
  {
    question: "Can I practise Kumbhak Therapy while taking medication?",
    answer:
      "Kumbhak Therapy can be practised alongside prescribed medication. Any decision to change prescribed medication should be made only in consultation with your treating doctor or psychiatrist.",
  },
  {
    question:
      "Is Kumbhak Therapy a substitute for medical treatment or psychotherapy?",
    answer:
      "No. Kumbhak Therapy is a complementary breathwork-based programme. It is not a substitute for medical diagnosis, psychiatric care, psychotherapy or prescribed treatment. Its focus is on building internal strength through structured practice, which may form an additional part of an individual's broader approach to well-being.",
  },
  {
    question: "How is Kumbhak Therapy delivered?",
    answer:
      "The programme is delivered online, allowing participants to learn and practise from their homes or other suitable locations. Sessions are conducted through online interactions, and participants receive guidance on learning and performing their individualised practices.",
  },
  {
    question: "Are the sessions conducted individually or in groups?",
    answer: "We offer both group and individual classes.",
  },
  {
    question: "How is the programme structured?",
    answer:
      "The programme consists of learning sessions, guided practice sessions, individual assessments and customised practice recommendations. Learning materials and notes are also shared for future reference.",
  },
];

export default function KumbhakFAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-surface py-14 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-label mb-1.5 font-medium uppercase tracking-[0.25em] text-primary">
              Common Questions
            </p>
            <h2 className="font-serif text-xl font-medium tracking-tight text-text md:text-2xl">
              Frequently Asked Questions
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
                    {index + 1}. {faq.question}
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
                  <div className="space-y-2.5 border-t border-border-light bg-surface/60 px-4 py-3.5 sm:px-5">
                    <p className="max-w-3xl text-xs leading-6 text-text-secondary md:text-sm">
                      {faq.answer}
                    </p>
                    {faq.note && (
                      <p className="max-w-3xl text-xs italic leading-6 text-text-muted md:text-[13px]">
                        Note: {faq.note}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions */}
        <div className="mt-8 rounded-[var(--radius-md)] border border-border bg-background-soft/60 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="space-y-1">
            <h3 className="text-label font-semibold uppercase tracking-[0.2em] text-text">
              Still have questions?
            </h3>
            <p className="text-xs leading-6 text-text-secondary md:text-sm">
              If you would like to understand Kumbhak Therapy better or have a
              question that is not covered here, connect with our team. We will
              be happy to help you understand the approach and the programme.
            </p>
          </div>

          <div className="mt-4 flex shrink-0 flex-wrap items-center gap-2.5 sm:mt-0">
            <a
              href="/contact"
              className="btn-primary inline-flex items-center justify-center px-4 py-2 text-xs font-medium md:text-sm"
            >
              Contact Us
            </a>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface px-4 py-2 text-xs font-medium text-text transition-colors hover:bg-surface-hover md:text-sm"
            >
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
