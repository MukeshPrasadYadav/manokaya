// app/components/kumbhak/WhatisKumbhak.tsx

import Image from "next/image";
import {
  LuHeart,
  LuFlower2,
} from "react-icons/lu";

import { BsLungs } from "react-icons/bs";
import { PiFlowerLotus } from "react-icons/pi";

const features = [
  { icon: BsLungs, title: "Regulates", subtitle: "Breath" },
  { icon: PiFlowerLotus, title: "Calms", subtitle: "the Mind" },
  { icon: LuHeart, title: "Balances", subtitle: "Emotions" },
  { icon: LuFlower2, title: "Enhances", subtitle: "Well-being" },
];

const benefits = [
  "Improves focus and mental clarity",
  "Helps manage stress and anxiety",
  "Brings emotional balance",
  "Supports overall well-being",
];

export default function WhatisKumbhak() {
  return (
    <section className="w-full bg-[#faf9f4] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 xl:px-12">

      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.05fr_1.15fr_0.95fr] lg:gap-5 xl:gap-7">

        {/* COLUMN 1 - WHAT IS KUMBHAK */}
        <div className="flex min-w-0 flex-col justify-center py-2 lg:py-4">

          <h2 className="font-serif text-2xl font-semibold text-[#104a38] sm:text-3xl">
            What is Kumbhak?
          </h2>

          <div className="mt-3 h-[2px] w-12 bg-[#77947f]" />

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#34483f] sm:text-base sm:leading-7">
            Kumbhak is a structured breath retention technique
            that works with your natural breath cycle. It helps
            create a calm mind, steady emotions and a balanced
            inner state.
          </p>

          {/* Feature Icons */}
          <div className="mt-7 grid grid-cols-4 divide-x divide-[#d9dfd5]">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="flex min-w-0 flex-col items-center gap-2 px-1 text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8eee4] sm:h-12 sm:w-12">
                    <Icon className="h-6 w-6 text-[#15583f]" />
                  </div>

                  <p className="text-[11px] leading-4 text-[#263e34] sm:text-xs">
                    {feature.title}
                    <br />
                    {feature.subtitle}
                  </p>
                </div>
              );
            })}

          </div>
        </div>

        {/* COLUMN 2 - IMAGE */}
        <div className="relative min-w-0 min-h-[280px] overflow-hidden rounded-xl sm:min-h-[350px] lg:min-h-[300px] xl:min-h-[340px]">

          <Image
            src="/ContactUs/ContactUsPageImage.png" 
            alt="Peaceful balanced stones representing inner balance"
            fill
            sizes="(max-width: 1024px) 100vw, 38vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />

          {/* Image Quote */}
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-5 sm:p-7">

            <p className="max-w-[220px] font-serif text-2xl italic leading-snug text-white sm:text-3xl">
              A simple practice with a profound impact.
            </p>

          </div>
        </div>

        {/* COLUMN 3 - KEY BENEFITS */}
        <div className="relative flex min-w-0 flex-col justify-center overflow-hidden rounded-xl bg-[#edf1e9] p-5 sm:p-7 lg:p-6 xl:p-8">

          {/* Decorative Icon */}
          <div className="pointer-events-none absolute -bottom-8 -right-5 opacity-[0.08]">
            <LuFlower2 className="h-36 w-36 text-[#15583f]" />
          </div>

          <div className="relative z-10">

            <h3 className="font-serif text-2xl font-semibold text-[#104a38]">
              Key Benefits
            </h3>

            <div className="mt-5 flex flex-col gap-4">

              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#356b54] text-xs text-white">
                    ✓
                  </span>

                  <p className="text-sm leading-6 text-[#263e34]">
                    {benefit}
                  </p>
                </div>
              ))}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
