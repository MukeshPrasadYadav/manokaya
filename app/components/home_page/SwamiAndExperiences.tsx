// app/components/home_page/SwamiAndExperiences.tsx

import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuPlay } from "react-icons/lu";



const experiences = [
  {
    name: "Eshita Ladkat",
    quote: "I feel more balanced and less anxious.",
    video: "/videos/chicago_manokaaya.mp4",
  },
  {
    name: "Rishabh Batra",
    quote: "My sleep has improved and I have more energy.",
    video: "/videos/chicago_manokaaya.mp4",
  },
  {
    name: "A Participant",
    quote: "A simple practice with profound results.",
    video: "/videos/chicago_manokaaya.mp4",
  },
];

export default function SwamiAndExperiences() {
  return (
    <section className="w-full bg-[#faf9f3] px-5 py-5 md:px-9">
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">

        {/* Swamiji Introduction */}
        <div className="flex flex-col gap-5 rounded-xl border border-[#eae8df] bg-[#fbfaf6] p-4 sm:flex-row sm:items-center">

          {/* Portrait */}
          <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-lg sm:h-[180px] sm:w-[38%]">
            <Image
              src="/Swami_ji/about_swami.jpg"
              alt="Swami Srii Raj Vibhu"
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 100vw, 200px"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col items-start">
            <h2 className="font-serif text-xl font-semibold text-[#103e32]">
              Meet Swami Srii Raj Vibhu
            </h2>

            <p className="mt-2 text-sm leading-[1.5] text-[#39433e]">
              Spiritual teacher and wellness guide, Swami
              Srii Raj Vibhu has dedicated his life to the
              study and revival of Kumbhak. Through years
              of practice and research, he shares simple,
              effective and accessible wisdom for everyone.
            </p>

            <Link
              href="/about_Swami_ji"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#174d3c] transition-all hover:gap-3"
            >
              Read His Full Story
              <LuArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* Participant Experiences */}
        <div className="rounded-xl border border-[#eae8df] bg-[#fbfaf6] p-4">

          <h2 className="mb-3 font-serif text-xl font-semibold text-[#103e32]">
            Participant Experiences
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {experiences.map((experience) => (
              <div key={experience.name} className="min-w-0">

                {/* Video Thumbnail */}
                <Link
                  href="/experiences"
                  aria-label={`Watch ${experience.name}'s experience`}
                  className="group relative block h-[90px] overflow-hidden rounded-lg"
                >
                  <video
                    src={experience.video} // or experience.image if you're reusing the field
                    poster={experience.video} // optional: keeps a preview frame before playback
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label={`${experience.name} experience`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white bg-black/40 text-white transition-all group-hover:scale-110 group-hover:bg-[#145744]">
                      <LuPlay size={17} fill="white" />
                    </span>
                  </div>
                </Link>

                {/* Testimonial */}
                <h3 className="mt-2 font-serif text-sm font-semibold text-[#142f28]">
                  {experience.name}
                </h3>

                <p className="mt-1 text-xs leading-[1.4] text-[#39433e]">
                  "{experience.quote}"
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/experiences"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#174d3c] transition-all hover:gap-3"
          >
            View More Experiences
            <LuArrowRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
