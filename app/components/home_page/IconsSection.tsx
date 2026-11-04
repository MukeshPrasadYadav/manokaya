// app/components/home_page/IconsSection.tsx

import { FaRegHeart } from "react-icons/fa";
import { PiFlowerLotusBold, PiLeaf } from "react-icons/pi";
import { FiSun } from "react-icons/fi";
import { HiOutlineUserGroup } from "react-icons/hi2";

const features = [
  {
    title: "Calmer Mind",
    Icon: PiFlowerLotusBold,
  },
  {
    title: "Emotional Balance",
    Icon: FaRegHeart,
  },
  {
    title: "Improved Focus",
    Icon: FiSun,
  },
  {
    title: "Inner Clarity",
    Icon: PiLeaf,
  },
  {
    title: "Greater Wellbeing",
    Icon: HiOutlineUserGroup,
  },
];

export default function IconsSection() {
  return (
    <section className="w-full bg-surface border-y border-border-light px-4 py-2 sm:px-8 sm:py-8 lg:px-16">

      <div className="
        mx-auto grid max-w-[1440px]
        grid-cols-2
        sm:grid-cols-3
        lg:grid-cols-5
      ">

        {features.map(({ title, Icon }, index) => (
          <div
            key={title}
            className={`
              group flex flex-col items-center justify-center
              gap-3 px-2 py-5
              transition duration-300
              hover:bg-surface-hover
              ${index < 4 ? "lg:border-r lg:border-border-light" : ""}
              ${index % 2 === 0 ? "border-r border-border-light sm:border-r-0 lg:border-r" : ""}
              ${index < 3 ? "sm:border-b sm:border-border-light lg:border-b-0" : ""}
              ${index === 4 ? "col-span-2 sm:col-span-1" : ""}
            `}
          >

            {/* Icon Circle */}
            <div className="
              flex h-12 w-12 sm:h-14 sm:w-14
              items-center justify-center
              rounded-full
              bg-background-soft
              text-primary
              transition duration-300
              group-hover:bg-primary
              group-hover:text-text-inverse
            ">
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>

            {/* Feature Name */}
            <h2 className="
              text-center text-sm font-medium
              text-text
              sm:text-base
            ">
              {title}
            </h2>

          </div>
        ))}

      </div>
    </section>
  );
}
