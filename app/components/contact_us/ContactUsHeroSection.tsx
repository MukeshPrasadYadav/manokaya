// app/components/contact_us/ContactUsHeroSection.tsx

import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight,
  LuMessageCircle,
} from "react-icons/lu";

export default function ContactHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#faf9f0]">

      {/* Decorative Leaves */}
      <div className="pointer-events-none absolute -left-12 -top-12 z-10 hidden opacity-50 lg:block">
        {/* <Image
          src="/ContactUs/ContactUsPageImage.png"
          alt=""
          width={220}
          height={220}
          className="object-contain"
        /> */}
      </div>

      <div className="mx-auto grid min-h-[500px] w-full max-w-[1600px] grid-cols-1 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-16 lg:px-12 xl:px-20 xl:py-20">

          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-5">
            <span className="h-[2px] w-12 bg-[#77947f]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#285c49] sm:text-xs">
              Connect With Us
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-[700px] font-serif text-[43px] font-medium leading-[1.08] tracking-tight text-[#124b3c] sm:text-6xl md:text-7xl xl:text-[82px]">
            Let&apos;s Begin
            <br />

            <span className="italic">
              a Calmer You.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[570px] text-[14px] leading-7 text-[#34483f] sm:text-base sm:leading-8">
            Whether you have questions, need guidance, or are
            ready to begin your wellness journey, we&apos;re here
            to help you find the right path towards a calmer,
            healthier and more balanced life.
          </p>

          

          {/* Quote */}
          <div className="mt-10 border-l-[3px] border-[#77947f] pl-6 sm:mt-12">
            <p className="font-serif text-xl italic leading-relaxed text-[#285c49] sm:text-2xl">
              A conversation today,
              <br />
              a calmer tomorrow.
            </p>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative min-h-[350px] overflow-hidden sm:min-h-[480px] lg:min-h-[620px]">

          <Image
            src="/ContactUs/ContactUsPageImage.png"
            alt="Peaceful wellness setting with zen stones, lotus and natural greenery"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-right"
          />

          {/* Soft image transition */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#173b2e]/20 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#faf9f0]/10 lg:via-transparent lg:to-transparent" />

          {/* Image Caption */}
          <div className="absolute bottom-8 right-6 z-10 max-w-[300px] text-right sm:bottom-12 sm:right-10">
            <p className="font-serif text-2xl italic leading-snug text-white drop-shadow-md sm:text-3xl">
              Real Conversations.
              <br />
              Real Change.
            </p>

            <span className="ml-auto mt-4 block h-[2px] w-12 bg-white/80" />
          </div>

        </div>

      </div>

    </section>
  );
}
