// app/components/about_swami_ji/AboutSwamiJiHeroSection.tsx
import Image from "next/image";

interface SwamyHeroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
}

export default function SwamyHeroSection({
  imageSrc = "/Swami_ji/Swami_ji_photo.jpg",
  imageAlt = "Swamy Srii RajVibhu",
}: SwamyHeroSectionProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden border-b border-border bg-background">
      {/* Soft radial highlight matching the Manokaaya hero */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,var(--color-background-soft)_0%,var(--color-background)_62%)]"
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:px-[5.7%] md:py-16 lg:gap-16">
        {/* Text */}
        <div className="relative z-10">
          <p className="text-label mb-3 font-medium uppercase tracking-[0.24em] text-accent">
            A Life Dedicated to Inner Wellbeing
          </p>

          <h1 className="font-serif text-[38px] leading-[1.08] tracking-tight text-text sm:text-[48px] lg:text-[62px]">
            Swamy Srii RajVibhu
          </h1>

          <p className="text-body mt-5 max-w-[600px] text-text-secondary">
            Swami Srii Raj Vibhu has devoted his life to reviving and sharing
            the timeless wisdom of Kumbhak, helping individuals experience
            greater mental clarity, emotional balance and a more meaningful
            life.
          </p>

          <div className="mt-7 flex items-center gap-4">
            <span className="h-px w-10 shrink-0 bg-primary" />
            <p className="font-serif text-[17px] italic text-primary-dark md:text-[20px]">
              “Breath, awareness, and steady inner balance.”
            </p>
          </div>
        </div>

        {/* Full Image: centered, uncropped, fills available height */}
        <div className="relative flex w-full items-center justify-center md:justify-end">
          <div className="relative h-[420px] w-full max-w-[520px] overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-surface p-2 shadow-md sm:h-[520px] md:h-[75svh] md:max-h-[760px]">
            <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-2xl)-6px)] bg-background-soft">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-contain object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
