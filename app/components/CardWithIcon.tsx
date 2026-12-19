// app/components/CardWithIcon.tsx



import { ReactNode } from "react";

export interface CardWithIconProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export default function CardWithIcon({
  title,
  description,
  icon,
}: CardWithIconProps) {
  return (
    <div className="group flex h-full min-h-[160px] w-full flex-col items-center justify-center rounded-xl border border-[#eae9df] bg-[#f7f6ef] px-5 py-6 text-center transition-all duration-300 hover:bg-[#eef1e7]">

      {/* Icon */}
      <div className="mb-3 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e3eada] transition-transform duration-300 group-hover:scale-105">
        {icon}
      </div>

      {/* Title */}
      <h3 className="font-serif text-lg font-semibold leading-tight text-[#103e32]">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-[#35413b]">
        {description}
      </p>

    </div>
  );
}
