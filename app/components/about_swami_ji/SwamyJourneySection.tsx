// app/components/about_swami_ji/SwamyJourneySection.tsx
import Image from "next/image";
import React from "react";

interface SwamyJourneySectionProps {
  imageSrc?: string;
  imageAlt?: string;
}

export default function SwamyJourneySection({
  imageSrc = "/Swami_ji/Swami_journey.jpg",
  imageAlt = "Swamy Srii RajVibhu journey",
}: SwamyJourneySectionProps) {
  return (
    <section className="w-full border-b border-border bg-surface section-padding">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left: Image */}
        <div className="relative h-[380px] w-full overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-background-soft p-2 shadow-md sm:h-[460px] lg:h-[540px]">
          <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-2xl)-6px)]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Right: Heading & Narrative */}
        <div className="space-y-6">
          <div>
            <p className="text-label font-semibold uppercase tracking-[0.14em] text-accent">
              Biography and journey
            </p>

            <h2 className="text-section mt-4 font-serif font-medium tracking-tight text-text">
              A quest for meaning and inner stillness.
            </h2>

            <p className="text-body mt-4 font-medium text-primary-dark">
              Swamy Srii RajVibhu is also fondly known as Kumbhak Yogi and
              Kumbhak Swamy.
            </p>
          </div>

          <div className="space-y-5 rounded-[var(--radius-2xl)] border border-border bg-background p-7 shadow-sm sm:p-9">
            <p className="text-body text-text-secondary">
              Born in Bihar, Bharat, Swamy Srii RajVibhu was a child who was
              fond of art and sports. During his growing up years, he had an
              unwavering focus towards sports. However, when he was 14 years
              old, a life-altering accident led to the removal of his eye lens.
              The physical limitation hampered his ability to pursue sports,
              which he was completely immersed in and he felt as if everything
              he cherished had slipped away.
            </p>

            <p className="text-body text-text-secondary">
              He found himself plunging into an inner world of turmoil and
              instability and thus began his journey—a quest to find meaning, to
              seek fulfilment, and to ask the profound question:
            </p>

            <blockquote className="border-l-2 border-primary pl-5">
              <p className="font-serif text-xl italic leading-snug text-primary-dark sm:text-2xl">
                “What is life really all about?”
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
