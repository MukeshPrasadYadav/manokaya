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
      <div className="mb-4 flex items-center gap-2">
        <div
          className="flex items-center gap-0.5 text-[13px] text-[#c88a2b]"
          aria-label={`${rating.toFixed(1)} out of 5 stars`}
        >
          {[0, 1, 2, 3, 4].map((star) => (
            <span
              key={star}
              className={star < filledStars ? "text-[#c88a2b]" : "text-[#e5d5be]"}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-xs font-semibold text-[#d6893e]">
          {rating.toFixed(1)}
        </span>
      </div>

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
          <p className="mt-0.5 truncate text-[11px] font-medium text-[#e08a49]">
            {subtitle}
          </p>
        </div>
      </div>
    </article>
  );
}
