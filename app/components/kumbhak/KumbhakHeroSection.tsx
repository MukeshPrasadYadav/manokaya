// app/components/kumbhak/KumbhakHeroSection.tsx

// app/components/kumbhak/KumbhakHeroSection.tsx

export default function KumbhakHero() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(84,121,102,0.10),transparent_65%)]"
      />

      {/* Hero Content */}
      <div className="relative mx-auto flex min-h-[480px] max-w-[1200px] flex-col items-center justify-center px-6 py-20 text-center sm:px-10 sm:py-24 lg:min-h-[540px] lg:py-28">

        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="text-label font-semibold uppercase tracking-[0.24em] text-primary">
            The Science of Breath
          </span>
          <span className="h-px w-8 bg-primary" />
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl font-serif text-[clamp(2.75rem,7vw,4.75rem)] font-semibold leading-[1.08] tracking-tight text-text">
          Understanding
          <span className="mt-2 block text-primary">
            Kumbhak
          </span>
        </h1>

        {/* Decorative Divider */}
        <div className="my-7 flex items-center gap-3">
          <span className="h-px w-10 bg-accent/70" />
          <span className="h-2 w-2 rotate-45 bg-accent" />
          <span className="h-px w-10 bg-accent/70" />
        </div>

        {/* Description */}
        <p className="max-w-2xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
          Kumbhak is a guided breathwork practice that uses
          specific patterns of breath retention to create a
          natural internal pause. It supports mental clarity,
          emotional balance and overall well-being.
        </p>

        {/* Closing Thought */}
        <p className="mt-7 font-serif text-lg italic text-primary sm:mt-9 sm:text-xl">
          Pause. Breathe. Rebalance.
        </p>

      </div>
    </section>
  );
}
