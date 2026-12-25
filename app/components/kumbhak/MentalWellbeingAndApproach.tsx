// app/components/kumbhak/MentalWellbeingAndApproach.tsx

// app/components/kumbhak/MentalWellbeingAndApproach.tsx

import {
  Brain,
  Heart,
  Activity,
  Cloud,
  BatteryLow,
  RefreshCw,
  Focus,
  Info,
  BookOpen,
  Wind,
  Sprout,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const wellbeingAreas = [
  { title: "Anxiety and persistent worry", icon: Brain },
  { title: "Panic and fear", icon: Heart },
  { title: "Stress and emotional overwhelm", icon: Activity },
  { title: "Low mood and depressive experiences", icon: Cloud },
  { title: "Burnout and mental fatigue", icon: BatteryLow },
  { title: "Overthinking and difficulty concentrating", icon: RefreshCw },
  { title: "Attention-related difficulties", icon: Focus },
];

const approachSteps = [
  {
    step: "01",
    title: "LEARN",
    subtitle: "Understand yourself",
    description:
      "Gain insights into how the mind functions, why mental health challenges arise, and how to navigate them. Understand the principles and techniques of Kumbhak Therapy.",
    icon: BookOpen,
  },
  {
    step: "02",
    title: "PRACTISE",
    subtitle: "Experience guided practice",
    description:
      "Learn and practise personalised Kumbhak techniques through guided sessions, with support to understand and refine your practice.",
    icon: Wind,
  },
  {
    step: "03",
    title: "CONTINUE",
    subtitle: "Build a regular routine",
    description:
      "Continue practising with ongoing guidance and support. Gradually integrate Kumbhak into your daily routine to nurture lasting mental and emotional well-being.",
    icon: Sprout,
  },
];

const MentalWellbeingAndApproach = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-background)] py-20 text-[var(--color-text)] sm:py-24 lg:py-28">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-[var(--color-primary)]/[0.035] blur-3xl"
      />

      <div className="mx-auto max-w-[1280px] space-y-24 px-5 sm:px-8 lg:space-y-32">

        {/* SUPPORT AREAS */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Left Heading */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">

            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[var(--color-accent)]" />
              <span className="text-label font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                Support Areas
              </span>
            </div>

            <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl lg:text-[54px]">
              Areas of Mental and
              <span className="mt-1 block italic text-[var(--color-primary)]">
                Emotional Well-being
              </span>
            </h2>

            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--color-accent)]/70" />
              <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
              <span className="h-px w-10 bg-[var(--color-accent)]/70" />
            </div>

            <p className="max-w-md text-[15px] leading-[1.95] text-[var(--color-text-secondary)] sm:text-base">
              People explore Kumbhak Therapy for support with a range of mental
              and emotional challenges, including:
            </p>

            <p className="max-w-sm border-l-2 border-[var(--color-accent)] pl-5 font-serif text-lg italic leading-relaxed text-[var(--color-primary-dark)]">
              Every individual's experience is different, and understanding
              those differences matters.
            </p>
          </div>

          {/* Right Support Cards */}
          <div className="space-y-6 lg:col-span-7">

            <div className="grid gap-3 sm:grid-cols-2">
              {wellbeingAreas.map((area, index) => {
                const Icon = area.icon;

                return (
                  <article
                    key={area.title}
                    className={`group flex items-center gap-4 rounded-xl border border-[var(--color-border-light)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/30 hover:shadow-[var(--shadow-md)] ${
                      index === 6 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-background-soft)] text-[var(--color-primary)] transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-medium leading-relaxed text-[var(--color-text)] sm:text-[15px]">
                      {area.title}
                    </span>

                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-[var(--color-accent)] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </article>
                );
              })}
            </div>

            {/* Important Assessment Note */}
            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent)]/25 bg-[var(--color-background-muted)]/60 p-6 sm:p-7">

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <Info className="h-5 w-5" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-label font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                    Individual Assessment Matters
                  </h3>

                  <p className="text-sm leading-[1.9] text-[var(--color-text-secondary)]">
                    Individuals living with more complex mental health
                    conditions, including bipolar disorder or schizophrenia,
                    require careful individual assessment, appropriate
                    clinical support, and the involvement of a family member
                    or caregiver who can provide support throughout the
                    programme.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* APPROACH SECTION */}
        <div className="space-y-12 border-t border-[var(--color-border)] pt-16 lg:pt-20">

          {/* Heading */}
          <div className="grid items-end gap-6 lg:grid-cols-12">

            <div className="space-y-5 lg:col-span-7">

              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-[var(--color-accent)]" />
                <span className="text-label font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                  Our Approach
                </span>
              </div>

              <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                A guided journey towards
                <span className="block italic text-[var(--color-primary)]">
                  better well-being.
                </span>
              </h2>
            </div>

            <p className="text-[15px] leading-[1.95] text-[var(--color-text-secondary)] lg:col-span-5">
              We combine structured learning, guided Kumbhak practice and
              ongoing support with insights into how the mind works, why we
              experience mental health challenges, and how we can move towards
              better mental and emotional well-being. This helps participants
              develop a deeper understanding of themselves and build a regular,
              sustainable practice.
            </p>
          </div>

          {/* Three Steps */}
          <div className="grid gap-5 md:grid-cols-3">

            {approachSteps.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.step}
                  className="group relative flex flex-col rounded-2xl border border-[var(--color-border-light)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/30 hover:shadow-[var(--shadow-md)] lg:p-8"
                >

                  {/* Top Row */}
                  <div className="mb-9 flex items-center justify-between">

                    <span className="font-serif text-5xl text-[var(--color-accent)]/50">
                      {item.step}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-background-soft)] text-[var(--color-primary)] transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col">
                    <span className="text-label font-semibold tracking-[0.22em] text-[var(--color-accent)]">
                      {item.title}
                    </span>

                    <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--color-text)]">
                      {item.subtitle}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.95] text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="mt-8 flex items-center gap-3 border-t border-[var(--color-border-light)] pt-5">
                    <span className="h-px w-8 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-14" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]/70">
                      Kumbhak Therapy
                    </span>
                  </div>

                </article>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};

export default MentalWellbeingAndApproach;
