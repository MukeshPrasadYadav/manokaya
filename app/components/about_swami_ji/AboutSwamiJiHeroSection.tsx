// app/components/about_swami_ji/AboutSwamiJiHeroSection.tsx

// app/components/about_swami_ji/AboutSwamiJiHeroSection.tsx

import Image from "next/image";
import { Sparkles } from "lucide-react";

interface SwamyHeroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
}

export default function SwamyHeroSection({
  imageSrc = "https://res.cloudinary.com/qh1av2xu/image/upload/v1798198504/Swami_ji_photo.webp",
  imageAlt = "Swamy Srii RajVibhu",
}: SwamyHeroSectionProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden border-b border-border bg-background">

      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,var(--color-background-soft)_0%,var(--color-background)_62%)]"
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:px-[5.7%] md:py-20 lg:gap-20">

        {/* Text Content */}
        <div className="relative z-10">

          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <p className="text-label font-medium uppercase tracking-[0.24em] text-accent">
              The Vision Behind Kumbhak Therapy
            </p>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[38px] leading-[1.08] tracking-tight text-text sm:text-[48px] lg:text-[62px]">
            Swamy Srii{" "}
            <span className="text-primary">RajVibhu</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 font-serif text-xl italic leading-relaxed text-primary-dark sm:text-2xl">
            A Life Dedicated to Inner Wellbeing
          </p>

          {/* Decorative Divider */}
          <div className="my-7 flex items-center gap-3">
            <span className="h-px w-12 bg-accent/70" />
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="h-px w-12 bg-accent/70" />
          </div>

          {/* Introduction */}
          <div className="space-y-5 text-[15px] leading-[1.95] text-text-secondary sm:text-base">
            <p>
              Swami Sri Raj Vibhu is a yogi blessed by the grace of Mahadev,
              reviving the ancient yogic science of Kumbhak (breath retention),
              which he calls the{" "}
              <span className="font-semibold text-primary-dark">
                "King of Ayurveda."
              </span>
            </p>

            <p>
              Through this practice, he aims to help people build inner
              resilience, balance their life force (Prana Shakti), and
              explore ways to support their wellbeing through the wisdom
              of ancient yogic practices.
            </p>
          </div>

          {/* Philosophy Highlight */}
          <div className="relative my-8 overflow-hidden rounded-2xl border border-primary/10 bg-surface/80 px-6 py-6 sm:px-7">
            <span className="absolute left-0 top-0 h-full w-1 bg-accent" />

            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              A Thought to Explore
            </p>

            <p className="font-serif text-lg leading-relaxed text-primary-dark sm:text-xl">
              Can we understand the human system more deeply and explore
              ways to strengthen it from within?
            </p>
          </div>

          {/* Closing Quote */}
          <div className="flex items-center gap-4">
            <span className="h-px w-10 shrink-0 bg-primary" />
            <p className="font-serif text-[17px] italic text-primary-dark md:text-xl">
              "Breath, awareness, and steady inner balance."
            </p>
          </div>
        </div>

        {/* Image */}
        {/* Image */}
<div className="relative flex h-full w-full items-center justify-center md:justify-end">
  <div className="relative aspect-[2/3] w-full max-w-[480px] overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-surface shadow-md">
    <Image
      src={imageSrc}
      alt={imageAlt}
      fill
      priority
      sizes="(min-width: 768px) 45vw, 100vw"
      className="object-cover object-center"
    />
  </div>
</div>

      </div>
    </section>
  );
}
