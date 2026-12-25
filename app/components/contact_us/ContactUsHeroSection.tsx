
// app/components/contact_us/ContactUsHeroSection.tsx

import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

export default function ContactHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-background">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,var(--color-background-soft)_0%,var(--color-background)_65%)]"
      />

      {/* Decorative Side Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-16 hidden h-64 w-64 rounded-full border border-primary/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 hidden h-72 w-72 rounded-full border border-accent/10 lg:block"
      />

      {/* Hero Content */}
      <div className="relative mx-auto flex min-h-[480px] w-full max-w-[1200px] flex-col items-center justify-center px-6 py-20 text-center sm:min-h-[520px] sm:px-10 sm:py-24 lg:min-h-[560px]">

        {/* Eyebrow */}
        <div className="mb-7 flex items-center gap-4">
          <span className="h-px w-10 bg-accent sm:w-12" />

          <span className="text-label font-semibold uppercase tracking-[0.28em] text-primary">
            Contact Us
          </span>

          <span className="h-px w-10 bg-accent sm:w-12" />
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl font-serif text-[42px] font-medium leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-[72px]">
          Let&apos;s Begin
          <span className="mt-2 block italic text-primary">
            a Conversation.
          </span>
        </h1>

        {/* Decorative Divider */}
        <div className="my-8 flex items-center gap-3">
          <span className="h-px w-12 bg-accent/70" />
          <span className="h-2 w-2 rotate-45 bg-accent" />
          <span className="h-px w-12 bg-accent/70" />
        </div>

        {/* Description */}
        <p className="max-w-2xl text-sm leading-8 text-text-secondary sm:text-base sm:leading-9">
          Whether you are exploring Kumbhak Therapy for yourself or a loved
          one, or simply wish to understand how the practice works, we are
          here to help. Every individual&apos;s needs are different. Get in
          touch to learn more about the approach and programme.
        </p>

        {/* CTA */}
        <Link
          href="#contact-details"
          className="btn-primary group mt-9 inline-flex items-center gap-3 rounded-md px-7 py-3.5 text-sm font-semibold shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          Send an enquiry
          <LuArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        {/* Closing Quote */}
        <div className="mt-12 border-t border-primary/10 pt-7">
          <p className="font-serif text-lg italic leading-relaxed text-primary-dark sm:text-xl">
            A conversation today,
            <br />
            a calmer tomorrow.
          </p>
        </div>

      </div>
    </section>
  );
}
