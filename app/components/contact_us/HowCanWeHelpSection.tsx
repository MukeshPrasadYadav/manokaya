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
            <p className="text-label font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
              How We Can Support You
            </p>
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

        {/* Support Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">

          {supportAreas.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="
                  group relative flex min-h-[220px] flex-col
                  overflow-hidden rounded-2xl
                  border border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  p-7
                  shadow-[var(--shadow-sm)]
                  transition-all duration-300 ease-out
                  hover:-translate-y-1
                  hover:border-[var(--color-primary)]/30
                  hover:shadow-[var(--shadow-md)]
                  sm:p-8
                "
              >
                {/* Background Number */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute -right-2 -top-5
                    font-serif text-[100px] font-medium leading-none
                    text-[var(--color-primary)]/[0.045]
                    transition-colors duration-300
                    group-hover:text-[var(--color-primary)]/[0.09]
                  "
                >
                  {item.number}
                </span>

                {/* Icon and Number */}
                <div className="relative z-10 flex items-center justify-between">

                  <div className="
                    flex h-12 w-12 items-center justify-center
                    rounded-xl
                    bg-[var(--color-background-soft)]
                    text-[var(--color-primary)]
                    transition-all duration-300
                    group-hover:bg-[var(--color-primary)]
                    group-hover:text-[var(--color-text-inverse)]
                  ">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>

                  <span className="font-serif text-sm tracking-widest text-[var(--color-text-secondary)]/60">
                    {item.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="relative z-10 mt-7">
                  <h3 className="max-w-[280px] font-serif text-xl font-medium leading-snug text-[var(--color-text)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.8] text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="
                  absolute bottom-0 left-0 h-[3px] w-0
                  bg-[var(--color-accent)]
                  transition-all duration-500
                  group-hover:w-full
                " />
              </div>
            );
          })}

        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:mt-16">

          <div className="flex items-center gap-2 text-[var(--color-primary)]">
            <Sparkles className="h-4 w-4" strokeWidth={1.5} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Your Journey Begins With Understanding
            </span>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Have questions about the programme or want to understand
            whether it is suitable for your needs? We&apos;re here to help.
          </p>

          

        </div>

      </div>
    </section>
  );
}
