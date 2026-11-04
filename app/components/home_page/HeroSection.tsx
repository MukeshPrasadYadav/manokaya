// app/components/home_page/HeroSection.tsx

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f8f6ed]">

      {/* Hero Image */}
      <div className="
        relative w-full
        aspect-[16/10]
        sm:aspect-[16/8]
        md:absolute md:inset-y-0 md:right-0
        md:aspect-auto md:w-[62%]
        lg:w-[60%]
      ">
        <Image
          src="/manokaaya-hero-bg.jpg"
          alt="Woman meditating in the mountains"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover object-[center_45%]"
        />

        {/* Image blending */}
        <div className="
          absolute inset-0
          bg-gradient-to-b
          from-transparent via-transparent
          to-[#f8f6ed]
          md:bg-gradient-to-r
          md:from-[#f8f6ed]
          md:via-[#f8f6ed]/20
          md:to-transparent
        " />

        {/* Right Side Message - Desktop */}
        <div className="
          absolute right-[6%] bottom-[10%]
          hidden text-white
          lg:block
        ">
          <h2 className="font-serif text-2xl xl:text-3xl italic leading-tight">
            Conscious
            <br />
            Breath.
            <br />
            A Healthier You.
          </h2>

          <div className="mt-5 space-y-2 border-l border-white/80 pl-5 text-sm">
            <p>More Clarity</p>
            <p>More Balance</p>
            <p>More Compassion</p>
            <p>A Brighter Tomorrow</p>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="
        relative z-10 mx-auto w-full max-w-[1440px]
        px-5 pb-10 pt-2
        sm:px-8 sm:pb-14
        md:flex md:min-h-[520px]
        md:items-center md:px-10
        md:py-12
        lg:min-h-[560px] lg:px-16
      ">

        <div className="
          w-full max-w-[530px]
          md:w-[48%]
          lg:max-w-[530px]
        ">

          {/* Eyebrow */}
          <p className="
            mb-3 text-[10px] font-medium uppercase
            tracking-[0.25em] text-[#29483e]
            sm:text-[11px] sm:tracking-[0.35em]
          ">
            Breathe <span className="mx-1.5">•</span>
            Balance <span className="mx-1.5">•</span>
            Be Well
          </p>

          {/* Heading */}
          <h1 className="
            font-serif font-medium
            text-[clamp(2rem,5vw,3.625rem)]
            leading-[1.08]
            tracking-tight text-[#123b32]
          ">
            Mental and Emotional Wellbeing through Kumbhak
          </h1>

          {/* Description */}
          <p className="
            mt-4 max-w-[390px]
            text-sm leading-relaxed
            text-[#303b36]
            sm:text-base lg:text-lg
          ">
            A journey inwards to a calmer mind,
            balanced emotions and a healthier you.
          </p>

          {/* CTA */}
          <div className="
            mt-6 flex flex-col gap-3
            min-[420px]:flex-row
            sm:mt-7 sm:gap-4
          ">
            <Link
              href="/manokaaya"
              className="
                inline-flex items-center justify-center gap-3
                rounded-md bg-[#174d40]
                px-6 py-3 text-sm font-medium text-white
                transition hover:bg-[#10382e]
              "
            >
              Explore Manokaaya
              <span>→</span>
            </Link>

            <Link
              href="/connect"
              className="
                inline-flex items-center justify-center gap-3
                rounded-md border border-[#315a4e]
                px-6 py-3 text-sm font-medium text-[#173e34]
                transition hover:bg-[#174d40]
                hover:text-white
              "
            >
              Book a Session
            </Link>
          </div>

          {/* Quote */}
          <div className="mt-5 flex items-center gap-3 sm:mt-6">
            <span
              aria-hidden="true"
              className="shrink-0 text-3xl text-[#8b9c79]"
            >
              ❧
            </span>

            <p className="font-serif text-base italic text-[#58675d] sm:text-lg">
              &ldquo;Small steps. Profound change.&rdquo;
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
