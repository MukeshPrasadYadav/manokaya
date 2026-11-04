// app/components/home_page/TheApproachComponent.tsx

import {
  LuBookOpen,
  LuArrowRight,
  LuInfinity,
} from "react-icons/lu";
import { PiPlantBold } from "react-icons/pi";

const steps = [
  {
    title: "Learn",
    description: "Understand the science\nand techniques of Kumbhak.",
    icon: LuBookOpen,
  },
  {
    title: "Practice",
    description: "Guided sessions with\nstructured modules.",
    icon: PiPlantBold,
  },
  {
    title: "Continue",
    description: "Integrate into daily life\nfor lasting well-being.",
    icon: LuInfinity,
  },
];

export default function TheApproachComponent() {
  return (
    <section className="w-full bg-[#faf9f3] px-5 py-8 md:px-10 lg:px-14">
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-7 lg:grid-cols-[1.35fr_3fr] lg:gap-10">

        {/* Left Content */}
        <div className="flex flex-col items-start">
          <h2 className="font-serif text-2xl font-semibold text-[#103e32] md:text-[26px]">
            The Manokaaya Approach
          </h2>

          <p className="mt-2 max-w-[300px] text-sm leading-[1.5] text-[#303c37]">
            A structured and practical approach that combines
            ancient wisdom with guided practice to bring lasting
            wellbeing.
          </p>

          <a
            href="/approach"
            className="mt-4 inline-flex items-center gap-3 rounded-md bg-[#145744] px-5 py-2 text-xs font-medium text-white transition-all duration-300 hover:bg-[#0c4032]"
          >
            Discover Our Approach
            <LuArrowRight size={16} />
          </a>
        </div>

        {/* Right Steps */}
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="contents sm:contents">
                <div className="flex min-h-[112px] flex-col items-center justify-center rounded-xl bg-[#f1f2e9] px-3 py-3 text-center transition-all duration-300 hover:bg-[#e9eee2]">
                  <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#e3eada] text-[#174d3c]">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <h3 className="font-serif text-base font-semibold text-[#103e32]">
                    {step.title}
                  </h3>

                  <p className="mt-1 whitespace-pre-line text-[11px] leading-[1.4] text-[#35413b]">
                    {step.description}
                  </p>
                </div>

                {/* Arrow between cards */}
                {index !== steps.length - 1 && (
                  <div className="hidden items-center justify-center text-[#174d3c] sm:flex">
                    <LuArrowRight size={19} strokeWidth={1.5} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
