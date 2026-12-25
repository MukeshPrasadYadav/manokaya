
// app/components/resources_page/ResourcesHeroSection.tsx

export default function ResourcesHeroSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-background">

      {/* Subtle Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,var(--color-background-soft)_0%,var(--color-background)_65%)]"
      />

      {/* Hero Content */}
      <div className="mx-auto flex min-h-[420px] w-full max-w-[1200px] flex-col items-center justify-center px-6 py-20 text-center sm:min-h-[460px] sm:px-10 sm:py-24 lg:min-h-[500px]">

        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />

          <p className="text-label font-semibold uppercase tracking-[0.28em] text-primary">
            Manokaaya
            <span className="mx-2 text-accent">•</span>
            Resources
          </p>

          <span className="h-px w-8 bg-accent" />
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl font-serif text-[38px] font-medium leading-[1.12] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-[68px]">
          Follow, watch and
          <span className="mt-2 block text-primary">
            stay connected.
          </span>
        </h1>

        {/* Decorative Divider */}
        <div className="my-7 flex items-center gap-3">
          <span className="h-px w-12 bg-accent/70" />
          <span className="h-2 w-2 rotate-45 bg-accent" />
          <span className="h-px w-12 bg-accent/70" />
        </div>

        {/* Description */}
        <p className="max-w-2xl text-sm leading-8 text-text-secondary sm:text-base sm:leading-9">
          This resource area brings together Manokaaya&apos;s official
          channels and a clear route to common questions. Explore
          our content, stay informed, and continue your journey
          towards greater awareness and well-being.
        </p>

        {/* Closing Accent */}
        <p className="mt-8 font-serif text-lg italic text-primary-dark sm:text-xl">
          Explore. Learn. Stay connected.
        </p>

      </div>
    </section>
  );
}
