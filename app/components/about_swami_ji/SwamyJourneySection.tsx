
// app/components/about_swami_ji/SwamyJourneySection.tsx

import React from "react";

export default function SwamyJourneySection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-border bg-surface section-padding">
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent/60" />
            Biography and Journey
            <span className="h-px w-8 bg-accent/60" />
          </span>

          <h2 className="text-section font-serif font-medium leading-tight tracking-tight text-text">
            A quest for meaning
            <span className="block italic text-primary">
              and inner stillness.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-body leading-relaxed text-primary-dark">
            Swamy Srii RajVibhu is also fondly known as
            <span className="font-semibold"> Kumbhak Yogi </span>
            and
            <span className="font-semibold"> Kumbhak Swamy.</span>
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="mb-12 flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-border" />
          <span className="font-serif text-2xl text-accent">✧</span>
          <span className="h-px w-16 bg-border" />
        </div>

        {/* Biography Content */}
        <div className="mx-auto max-w-3xl space-y-8">

          <div className="relative rounded-[var(--radius-2xl)] border border-border bg-background p-7 shadow-sm sm:p-10">

            {/* Decorative Opening Quote */}
            <span className="absolute right-7 top-3 font-serif text-7xl leading-none text-accent/20">
              “
            </span>

            <div className="relative space-y-6">
              <p className="text-body leading-[1.9] text-text-secondary">
                Born in Bihar, Bharat, Swamy Srii RajVibhu was a child who was
                fond of art and sports. During his growing up years, he had an
                unwavering focus towards sports. However, when he was 14 years
                old, a life-altering accident led to the removal of his eye
                lens. The physical limitation hampered his ability to pursue
                sports, which he was completely immersed in, and he felt as if
                everything he cherished had slipped away.
              </p>

              <div className="h-px w-16 bg-accent/50" />

              <p className="text-body leading-[1.9] text-text-secondary">
                He found himself plunging into an inner world of turmoil and
                instability. Thus began his journey — a quest to find meaning,
                to seek fulfilment, and to ask the profound question:
              </p>
            </div>
          </div>

          {/* Highlighted Quote */}
          <div className="relative overflow-hidden rounded-[var(--radius-2xl)] bg-primary px-7 py-12 text-center shadow-sm sm:px-12 sm:py-14">
            <span className="mb-4 block font-serif text-5xl text-white/30">
              “
            </span>

            <blockquote>
              <p className="font-serif text-2xl italic leading-relaxed text-white sm:text-3xl lg:text-4xl">
                What is life really all about?
              </p>
            </blockquote>

            <div className="mx-auto mt-7 h-px w-16 bg-white/40" />

            <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
              The beginning of an inner journey
            </p>
          </div>

        </div>
      </div>

      {/* Subtle Background Decoration */}
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
    </section>
  );
}
