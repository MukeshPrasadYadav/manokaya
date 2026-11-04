// app/components/Manokaya_page/ManokayaHeroSection.tsx

import Image from "next/image";

export default function ManokayaHeroSection() {
  return (
    <section className="relative isolate w-full overflow-hidden border-b border-[#e5e0d5] bg-[#f8f6ef]">
      {/* Soft wall light (replaces the photo background) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,#efeadd_0%,#f8f6ef_60%)]"
      />

      <div className="mx-auto flex max-w-[1440px] flex-col md:min-h-[300px] md:flex-row md:items-center">
        {/* Text */}
        <div className="relative z-10 px-6 pb-4 pt-8 md:w-[52%] md:px-[5.7%] md:py-10 lg:w-[56%]">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#253b36] md:text-[11px]">
            Rooted in ancient wisdom. Relevant for today.
          </p>

          <h1 className="font-serif text-[36px] leading-[1.1] tracking-tight text-[#103b34] sm:text-[42px] lg:text-[56px]">
            What is Manokaaya?
          </h1>

          <p className="mt-4 max-w-[640px] text-[15px] leading-[1.55] text-[#263b3b] lg:text-[17px]">
            Manokaaya is a holistic wellbeing approach rooted in the ancient
            wisdom of Kumbhak. It brings together the science of breath,
            awareness and inner balance to support mental and emotional
            well-being in today’s fast-paced world.
          </p>

          <div className="mt-5 flex items-center gap-4">
            <span className="h-px w-10 shrink-0 bg-[#a9823d]" />
            <p className="font-serif text-[17px] italic text-[#254b40] md:text-[20px]">
              “Small steps. Profound change.”
            </p>
          </div>
        </div>

        {/* Visual: stacked under text on mobile, pinned right on md+ */}
        <div className="relative h-[210px] w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[48%] lg:w-[46%]">
          {/* Wooden table strip, fades out toward the text */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[44px] bg-gradient-to-b from-[#c99b64] to-[#b4824d] shadow-[inset_0_2px_6px_rgba(255,255,255,0.35)] md:h-[56px] [mask-image:linear-gradient(to_right,transparent,black_30%)]"
          />

          {/* Cutout: plant + vase + books (transparent PNG/WebP) */}
          <div className="absolute bottom-[10px] right-[6%] h-[92%] w-[min(88%,460px)] md:bottom-[14px] md:h-[88%]">
            <Image
              src="/Manokaya/Manokaya_hero_section.png"
              alt="A peaceful plant and books representing mindful living"
              fill
              priority
              sizes="(min-width: 768px) 460px, 90vw"
              className="object-contain object-bottom drop-shadow-[0_12px_14px_rgba(60,40,20,0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}