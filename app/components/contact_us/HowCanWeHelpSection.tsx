// app/components/contact_us/HowCanWeHelpSection.tsx

import {
  Brain,
  Moon,
  Heart,
  Focus,
  Sparkles,
  Wind,
  ArrowUpRight,
} from "lucide-react";

const supportAreas = [
  {
    number: "01",
    title: "Stress, Anxiety & Panic Episodes",
    description:
      "Understanding the relationship between stress, emotional responses and inner balance.",
    icon: Brain,
  },
  {
    number: "02",
    title: "Sleep Disturbances & Overthinking",
    description:
      "Exploring practices that support relaxation, awareness and a healthier sleep routine.",
    icon: Moon,
  },
  {
    number: "03",
    title: "Emotional Challenges & Burnout",
    description:
      "Building awareness and developing greater capacity to navigate everyday challenges.",
    icon: Heart,
  },
  {
    number: "04",
    title: "Focus, Attention & Emotional Regulation",
    description:
      "Exploring ways to develop focus, mindfulness and a more balanced response to emotions.",
    icon: Focus,
  },
  {
    number: "05",
    title: "General Mental & Emotional Well-being",
    description:
      "Learning about practices that encourage self-awareness and overall well-being.",
    icon: Sparkles,
  },
  {
    number: "06",
    title: "Kumbhak Therapy Programme",
    description:
      "Understanding the programme, its breath-retention practices and guided sessions.",
    icon: Wind,
  },
];

export default function HowCanWeHelpSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-background-soft)] py-20 sm:py-24 lg:py-28">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[var(--color-primary)]/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-[var(--color-accent)]/[0.06] blur-3xl"
      />

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[5.7%]">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[var(--color-accent)]" />
            
            
          </div>

          <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] font-medium leading-tight tracking-tight text-[var(--color-text)]">
            How Can We{" "}
            <span className="italic text-[var(--color-primary)]">
              Help You?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.9] text-[var(--color-text-secondary)] sm:text-base">
            Every individual&apos;s experience is different. You may be
            reaching out to understand Kumbhak Therapy and explore its
            practices in relation to any of the following areas.
          </p>

          {/* Decorative Element */}
          <div className="mt-7 flex items-center justify-center gap-2">
            <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
            <span className="h-1.5 w-8 rounded-full bg-[var(--color-accent)]/60" />
            <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
          </div>
        </div>

        

       

      </div>
    </section>
  );
}
