// app/components/home_page/BeginYourJourneyToday.tsx

import Link from "next/link";

export default function BeginYourJourneyToday() {
  return (
    <section className="
      w-full bg-primary-dark
      px-5 py-7 sm:px-8 sm:py-8
    ">
      <div className="
        mx-auto max-w-6xl
        flex flex-col items-start gap-5
        sm:flex-row sm:items-center sm:justify-between
      ">
        <div className="flex flex-col gap-2 text-white">
          <h2 className="
            text-xl sm:text-2xl
            font-semibold tracking-tight
          ">
            Begin Your Journey Today
          </h2>

          
        </div>

        <Link
          href="/contact"
          className="
            inline-flex items-center justify-center
            w-full sm:w-auto
            min-h-11
            rounded-lg
            bg-white text-green-950
            px-6 py-3
            text-sm font-semibold
            shadow-sm
            transition-all duration-300
            hover:bg-primary-hover hover:shadow-md
            active:scale-[0.98]
          "
        >
          Enquire Now
        </Link>
      </div>
    </section>
  );
}
