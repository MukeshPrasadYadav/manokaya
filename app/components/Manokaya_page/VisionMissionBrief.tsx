// app/components/Manokaya_page/VisionMissionBrief.tsx

import Link from "next/link";
import { GiThreeLeaves } from "react-icons/gi";
import { LuHeartHandshake, LuHandHeart } from "react-icons/lu";

const sections = [
  {
    title: "Our Vision",
    description:
      "To create a healthier, more mindful and compassionate world through the practice of Kumbhak.",
    icon: <GiThreeLeaves size={34} />,
  },
  {
    title: "Our Belief",
    description:
      "We believe that a balanced mind and emotional well-being are essential for a meaningful and fulfilling life.",
    icon: <LuHeartHandshake size={34} />,
  },
  {
    title: "Our Approach in Brief",
    description:
      "The Manokaaya approach combines ancient wisdom with a practical, step-by-step method to help you experience the true potential of Kumbhak.",
    icon: <LuHandHeart size={34} />,
  },
];

export default function VisionMissionBrief() {
  return (
    <section className="w-full border-y border-[#e9e7dc] bg-[#faf9f4]">
      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 px-5 py-7 sm:px-8 md:grid-cols-3 lg:px-12 xl:px-16">

        {sections.map((item, index) => (
          <div
            key={item.title}
            className={`flex items-start gap-4 py-5 md:px-5 lg:gap-5 lg:px-7 xl:px-10
              ${
                index !== 2
                  ? "border-b border-[#deddd3] md:border-b-0 md:border-r"
                  : ""
              }
              ${index === 0 ? "md:pl-0" : ""}
              ${index === 2 ? "md:pr-0" : ""}
            `}
          >
            {/* Icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e3ead8] text-[#174d3c] sm:h-16 sm:w-16">
              {item.icon}
            </div>

            {/* Content */}
            <div className="flex min-w-0 flex-1 flex-col">
              <h2 className="font-serif text-lg font-semibold leading-tight text-[#103e32] lg:text-xl">
                {item.title}
              </h2>

              <p className="mt-2 text-[13px] leading-[1.5] text-[#35413b] lg:text-sm">
                {item.description}
              </p>

              {/* Approach link */}
              {index === 2 && (
                <Link
                  href="/approach"
                  className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#176044] transition-all hover:gap-3"
                >
                  Explore Our Approach
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
