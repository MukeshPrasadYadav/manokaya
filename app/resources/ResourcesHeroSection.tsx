// app/resources/ResourcesHeroSection.tsx
// app/components/resources_page/ResourcesHeroSection.tsx

import Image from "next/image";
import Link from "next/link";

export default function ResourcesHeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Image (Swamiji) */}
      <div
        className="
          relative w-full
          aspect-[4/3]
          sm:aspect-[16/9]
          md:absolute md:inset-y-0 md:right-0
          md:aspect-auto md:w-[56%]
          lg:w-[54%]
        "
      >
        <Image
          src="/swamiji.jpg" // Replace with your actual filename in /public
          alt="Swamiji"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover object-top"
        />

        {/* Smooth blending into background */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-b
            from-transparent via-transparent
            to-background
            md:bg-gradient-to-r
            md:from-background
            md:via-background/25
            md:to-transparent
          "
        />
      </div>

      {/* Hero Content */}
      <div
        className="
          relative z-10 mx-auto w-full max-w-[1440px]
          px-5 pb-12 pt-4
          sm:px-8 sm:pb-16
          md:flex md:min-h-[480px]
          md:items-center md:px-10 md:py-14
          lg:min-h-[540px] lg:px-16
        "
      >
        <div className="w-full max-w-[540px] md:w-[50%]">
          {/* Eyebrow */}
          <p
            className="
              text-label mb-3 font-medium uppercase
              tracking-[0.25em] text-primary
              sm:tracking-[0.3em]
            "
          >
            Manokaaya <span className="mx-1.5 text-accent">•</span> Resources
          </p>

          {/* Heading */}
          <h1
            className="
              font-serif font-medium
              text-[clamp(2rem,4.5vw,3.5rem)]
              leading-[1.08]
              tracking-tight text-text
            "
          >
            Follow, watch and stay connected.
          </h1>

          {/* Description */}
          <p className="text-body mt-4 max-w-[460px] text-text-secondary">
            This resource area brings together Manokaaya&apos;s official channels
            and a clear route to common questions.
          </p>

          
        </div>
      </div>
    </section>
  );
}
