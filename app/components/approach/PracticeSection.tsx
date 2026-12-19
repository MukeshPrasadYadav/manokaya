// app/components/approach/PracticeSection.tsx
import React from "react";
import AppraochCards from "./AppraochCards";

const steps = [
  {
    step: 1,
    title: "Learn",
    description: "Understand the practice and how it is performed.",
  },
  {
    step: 2,
    title: "Practice",
    description: "Follow structured Kumbhak sessions with guidance.",
  },
  {
    step: 3,
    title: "Continue",
    description:
      "Use reminders, learning material, Telegram support and follow-up to maintain regular practice.",
  },
];

export default function PracticeSection() {
  return (
    <section className="w-full bg-surface section-padding">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-label font-semibold uppercase tracking-[0.14em] text-accent">
            The Practice Journey
          </p>

          <h2 className="text-section mt-4 font-serif font-medium tracking-tight text-text">
            Learn, practise and continue.
          </h2>

          <p className="text-body mt-5 text-text-secondary">
            A simple structure for building familiarity and regularity around
            Kumbhak practice.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((item) => (
            <AppraochCards
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
