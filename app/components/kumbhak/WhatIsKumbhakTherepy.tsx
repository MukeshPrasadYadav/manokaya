// app/components/kumbhak/WhatIsKumbhakTherepy.tsx

// app/components/kumbhak/WhatIsKumbhakTherepy.tsx

import {
  Activity,
  UserRound,
  BookOpen,
  HeartHandshake,
  Globe2,
  Info,
  Sparkles,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Activity,
    title: "Build Inner Strength, Not Just Manage Symptoms",
    description:
      "Focus on strengthening your internal capacity to support lasting mental and emotional well-being.",
  },
  {
    number: "02",
    icon: UserRound,
    title: "Personalised Practices Based on Pran Shakti Diagnosis",
    description:
      "Every individual undergoes a unique Pran Shakti diagnosis by Swami Sri Raj Vibhu, who recommends practices tailored to their individual needs.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Learn, Practise and Progress with Guidance",
    description:
      "A structured programme combining dedicated learning sessions, guided practice and continued support to help you integrate the techniques into daily life.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Direct Guidance from Swamy Srii RajVibhu",
    description:
      "Learn directly from Swami Ji, with opportunities to ask questions, gain clarity and receive guidance on your practice.",
  },
  {
    number: "05",
    icon: Globe2,
    title: "Accessible Anytime, Anywhere",
    description:
      "Entirely online, with simple practices that can be performed from the comfort of your home even while seated on a chair.",
  },
];

const WhatIsKumbhakTherepy = () => {
  return (
    <>

      <section  
        aria-labelledby="kumbhak-practice-title"
        className="relative isolate overflow-hidden bg-background-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        {/* Subtle Background Decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-20 -z-10 h-80 w-80 rounded-full bg-primary/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-80 w-80 rounded-full bg-accent/[0.05] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">

          {/* INTRODUCTION */}
          <div className="grid items-start gap-8 md:gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">

            {/* Section Heading */}
            <div className="space-y-5 lg:col-span-5 lg:space-y-6">

              <div className="inline-flex items-center gap-3">
                <span className="h-px w-9 bg-[var(--color-accent)]" />
                <span className="text-label font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                  The Practice
                </span>
              </div>

              <h2
                id="kumbhak-practice-title"
                className="max-w-lg font-serif text-[clamp(2.5rem,5vw,3.5rem)] font-medium leading-[1.12] tracking-tight text-text"
              >
                What is
                <span className="mt-1 block italic text-primary">
                  Kumbhak Therapy?
                </span>
              </h2>

              <div className="flex items-center gap-3 pt-2">
                <span className="h-px w-10 bg-accent/70" />
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="h-px w-10 bg-accent/70" />
              </div>

              <p className="max-w-sm font-serif text-lg italic leading-relaxed text-primary-dark">
                An ancient approach to breath awareness, brought into a
                structured practice for contemporary well-being.
              </p>
            </div>

            {/* Introduction Content */}
            <div className="space-y-5 border-t border-border-light pt-6 md:space-y-6 lg:col-span-7 lg:border-t-0 lg:pt-3">

              <p className="text-[15px] leading-[1.85] text-text-secondary sm:text-base sm:leading-[1.9]">
                <strong className="font-semibold text-text">
                  Kumbhak Therapy
                </strong>{" "}
                is a structured, personalised breathwork approach developed by
                Swamy Srii RajVibhu. Rooted in an ancient, lesser-known aspect of
                Ayurveda, this practice is being revived by Swami Ji for
                contemporary well-being.
              </p>

              <p className="text-[15px] leading-[1.85] text-text-secondary sm:text-base sm:leading-[1.9]">
                Unlike general breathing exercises or meditation, Kumbhak uses
                specialised breath-retention techniques. These are designed to
                stimulate the body's natural regulatory processes and strengthen
                internal functioning.
              </p>

              <p className="text-[15px] leading-[1.85] text-text-secondary sm:text-base sm:leading-[1.9]">
                Every individual undergoes a unique Pran Shakti diagnosis. Based
                on this, Swamy Ji recommends customised Kumbhak practices suited
                to their individual needs.
              </p>

            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="kumbhak-approach-title"
        className="border-y border-border bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          {/* FEATURE SECTION */}
          <div className="space-y-8 sm:space-y-10">

            {/* Feature Heading */}
            <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">

              <div className="space-y-4">
                <span className="text-label font-semibold uppercase tracking-[0.24em] text-accent">
                  The Kumbhak Approach
                </span>

                <h3
                  id="kumbhak-approach-title"
                  className="max-w-2xl font-serif text-[clamp(1.875rem,4vw,3rem)] font-medium leading-[1.12] text-text"
                >
                  What makes the practice
                  <span className="italic text-primary">
                    {" "}different?
                  </span>
                </h3>
              </div>

              <p className="max-w-sm text-sm leading-7 text-text-secondary lg:text-right">
                Discover the key elements that shape the Kumbhak Therapy
                learning experience.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 xl:gap-6">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.number}
                    className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border-light bg-surface p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6 lg:col-span-2 lg:min-h-[330px] lg:p-7 xl:min-h-[310px] ${
                      index === 3
                        ? "lg:col-start-2"
                        : index === 4
                          ? "lg:col-start-4"
                          : ""
                    }`}
                  >

                    {/* Number */}
                    <div className="mb-6 flex items-center justify-between sm:mb-8">
                      <span className="font-serif text-3xl text-accent/60">
                        {feature.number}
                      </span>

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background-soft text-primary">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col">
                      <h4 className="max-w-sm font-serif text-xl font-semibold leading-snug text-text sm:text-[22px]">
                        {feature.title}
                      </h4>

                      <p className="mt-3 text-sm leading-[1.8] text-text-secondary sm:mt-4 sm:leading-[1.9]">
                        {feature.description}
                      </p>
                    </div>

                    {/* Bottom Accent */}
                    <div className="mt-6 flex items-center gap-3 border-t border-border-light pt-4 sm:mt-7">
                      <span className="h-px flex-1 bg-border-light" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/70">
                        Kumbhak Therapy
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </div>

                  </article>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="kumbhak-scope-title"
        className="bg-background-soft px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-accent/25 bg-background-muted/60 p-5 sm:p-7 lg:p-9">

          {/* Decorative Accent */}
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-20 h-48 w-48 rounded-full border border-accent/15"
          />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:gap-6 lg:gap-7">

            {/* Icon */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Info className="h-5 w-5" strokeWidth={1.8} />
            </div>

            {/* Content */}
            <div className="max-w-4xl space-y-3">

              <span className="text-label font-semibold uppercase tracking-[0.22em] text-accent">
                An Important Note
              </span>

              <h4
                id="kumbhak-scope-title"
                className="font-serif text-xl font-medium leading-snug text-text sm:text-2xl"
              >
                Understanding the scope of the programme
              </h4>

              <p className="text-sm leading-[1.8] text-text-secondary sm:text-[15px] sm:leading-[1.9]">
                Kumbhak Therapy is a structured learning and practice
                programme, not an emergency treatment or crisis intervention
                service. Individuals experiencing an acute mental health
                crisis or severe psychiatric symptoms should seek immediate
                professional medical support. Participation can be considered
                once the individual is sufficiently stable and assessed as
                suitable.
              </p>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatIsKumbhakTherepy;
