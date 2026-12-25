// app/components/home_page/HeroSection.tsx

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#fdf8e7]">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#dce8d9]/40 blur-3xl"
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col-reverse lg:flex-row lg:items-stretch">

        {/* Text Content */}
        <div className="relative z-10 flex w-full flex-col justify-center px-6 pb-14 pt-8 sm:px-10 sm:pb-16 lg:w-[54%] lg:px-16 lg:py-20">
          <div className="w-full max-w-[630px]">

            {/* Eyebrow */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#c98970]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#496b5b] sm:text-xs sm:tracking-[0.28em]">
                Building Internal Strength
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.13] tracking-tight text-[#123b32]">
              An Individualised Approach to{" "}
              <span className="italic text-[#496b5b]">
                Mental and Emotional Well-being
              </span>{" "}
              Through Kumbhak Therapy
            </h1>

            {/* Guidance attribution */}
            <p className="mt-5 text-sm leading-relaxed text-[#496b5b] sm:text-base">
              Under the guidance of{" "}
              <span className="font-semibold text-[#123b32]">
                Swamy Srii RajVibhu
              </span>
            </p>

            {/* Decorative divider */}
            <div className="my-7 flex items-center gap-3">
              <span className="h-px w-12 bg-[#c98970]/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#c98970]" />
              <span className="h-px w-12 bg-[#c98970]/80" />
            </div>

            {/* Description */}
            <div className="space-y-5 text-[14px] leading-[1.9] text-[#46534c] sm:text-[15px]">

              <p>
                Anxiety, panic attacks, depression, insomnia, overthinking,
                attention-related difficulties, chronic stress and other
                mental health challenges can affect the way the mind and body
                function. Addressing these challenges requires more than
                managing their immediate symptoms. It also calls for building
                the internal strength and capacity to deal with them over time.
              </p>

              <p>
                At Manokaaya Therapies, we focus on building internal strength
                through{" "}
                <span className="font-semibold text-[#174d40]">
                  Kumbhak Therapy
                </span>
                {" "}&ndash; a structured, personalised breathwork-based
                practice developed by Swamy Srii Raj Vibhu.
              </p>

              <p>
                The approach centres on strengthening the individual&apos;s
                internal capacity through specific breath-retention techniques
                and consistent guided practice.
              </p>
            </div>

            {/* Highlight statement */}
            <div className="mt-7 border-l-[3px] border-[#c98970] bg-[#496b5b]/[0.06] px-5 py-4">
              <p className="font-serif text-base italic leading-relaxed text-[#315a4e] sm:text-lg">
                Building internal strength. Developing greater self-reliance.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#174d40] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#10382e] hover:shadow-md"
              >
                 Book a Session
                
              </Link>

              
            </div>

          </div>
        </div>

        {/* Swamiji Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[680px] lg:w-[46%]">

          <Image
            src="https://res.cloudinary.com/qh1av2xu/image/upload/v1798198489/HomeSwamiPhoto.webp"
            alt="Swamy Srii RajVibhu"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover object-top"
          />

          {/* Image blending */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              bg-gradient-to-b from-transparent via-transparent to-[#fdf8e7]/70
              lg:bg-gradient-to-r lg:from-[#fdf8e7] lg:via-[#fdf8e7]/10 lg:to-transparent
            "
          />
        </div>

      </div>
    </section>
  );
}
