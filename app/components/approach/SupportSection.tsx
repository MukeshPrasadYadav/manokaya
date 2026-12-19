// app/components/approach/SupportSection.tsx
import React from "react";

const supportItems = [
  "Onboarding and Telegram access",
  "Reminders and practice guidance",
  "Session notes and materials",
  "Clarifications and follow-up",
];

export default function SupportSection() {
  return (
    <section className="w-full border-y border-border bg-background-soft section-padding">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Left Content */}
        <div className="max-w-lg">
          <p className="text-label font-semibold uppercase tracking-[0.14em] text-accent">
            After Joining
          </p>

          <h2 className="text-section mt-4 font-serif font-medium tracking-tight text-text">
            Support beyond the session.
          </h2>

          <p className="text-body mt-5 text-text-secondary">
            Practical learning support helps participants stay connected to the
            rhythm of regular practice.
          </p>
        </div>

        {/* Right 2x2 Grid Card */}
        <div className="overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-surface shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {supportItems.map((item, index) => (
              <div
                key={item}
                className={`p-7 text-body font-medium text-text-secondary sm:p-9 ${
                  index < 2 ? "border-b border-border-light" : ""
                } ${
                  index === 2 ? "border-b border-border-light sm:border-b-0" : ""
                } ${index % 2 === 0 ? "sm:border-r sm:border-border-light" : ""}`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
