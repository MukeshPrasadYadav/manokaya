// app/components/TestimonialCard.tsx
import React from "react";

interface TestimonialCardProps {
  name: string;
  rating: number;
  description: string;
  subtitle?: string;
  className?: string;
}

export function TestimonialCard({
  name,
  rating,
  description,
  subtitle = "Client Experience",
  className = "",
}: TestimonialCardProps) {
  const filledStars = Math.max(0, Math.min(5, Math.round(rating)));
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <article
      className={`flex w-full max-w-[320px] flex-col rounded-[20px] border border-[#f7e9d7] bg-[#fff8ef] p-6 shadow-[0_10px_26px_rgba(186,134,78,0.08)] ${className}`}
    >
      {/* Rating */}
      
      {/* Quote */}
      <div className="flex-1">
        <div
          className="mb-2 font-serif text-2xl leading-none text-[#e5b58a]"
          aria-hidden="true"
        >
          “
        </div>
        <p className="line-clamp-7 text-left text-[13.5px] leading-[1.65] text-[#5e5852]">
          {description}
        </p>
      </div>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3 border-t border-[#f2e2ce] pt-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e57c33] text-xs font-semibold text-white">
          {initial}
        </div>
        <div className="min-w-0 text-left leading-tight">
          <p className="truncate text-[13px] font-semibold text-[#2e2a26]">
            {name}
          </p>
          
        </div>
      </div>
    </article>
  );
}
