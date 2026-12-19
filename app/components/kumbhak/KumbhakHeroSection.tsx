// app/components/kumbhak/KumbhakHeroSection.tsx

import Image from "next/image";
import Link from "next/link";

export default function KumbhakHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#faf9f4]">

      {/* Desktop Background Image */}
      <div className="absolute inset-0 hidden lg:block">
        <Image
          src="/kumbhak/KumbhakHero.png"
          alt="Peaceful meditation in the mountains"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f4] via-[#faf9f4]/95 via-35% to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-7 px-5 py-8 sm:px-8 sm:py-12 lg:grid lg:min-h-[470px] lg:grid-cols-2 lg:items-center lg:gap-8 lg:px-16 lg:py-20">

        {/* Mobile / Tablet Image - First */}
        <div className="relative order-1 h-[220px] w-full overflow-hidden rounded-xl sm:h-[320px] md:h-[380px] lg:hidden">
          <Image
            src="/kumbhak/KumbhakHero.png"
            alt="Woman meditating in a peaceful mountain landscape"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Text Content */}
        <div className="order-2 max-w-xl lg:order-none">

          <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.3em] text-[#547966] sm:text-xs">
            Kumbhak
          </span>

          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#104a38] sm:text-5xl md:text-6xl xl:text-7xl">
            Understanding
            <br />
            Kumbhak
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-7 text-[#34483f] sm:mt-5 sm:text-base sm:leading-8">
            Kumbhak is a guided breathwork practice that uses
            specific patterns of breath retention to create a
            natural internal pause. It supports mental clarity,
            emotional balance and overall well-being.
          </p>

          

        </div>

        {/* Desktop Quote */}
        <div className="hidden items-center justify-end lg:flex">
          <p className="font-serif text-3xl italic leading-[1.4] text-white drop-shadow-lg xl:text-4xl">
            Pause.
            <br />
            Breathe.
            <br />
            Rebalance.
          </p>
        </div>

      </div>
    </section>
  );
}
