// app/components/approach/AppraochCards.tsx
import React from "react";

export interface ApproachCardsProps {
  step: string | number;
  title: string;
  description: string;
  className?: string;
}

function AppraochCards({
  step,
  title,
  description,
  className = "",
}: ApproachCardsProps) {
  const formattedStep =
    typeof step === "number" ? String(step).padStart(2, "0") : step;

  return (
    <article
      className={`flex h-full flex-col rounded-[var(--radius-2xl)] border border-border bg-surface-warm p-7 shadow-sm transition-all duration-200 hover:border-border-dark hover:shadow-md sm:p-9 ${className}`}
    >
      <span className="text-label font-medium tracking-[0.12em] text-accent tabular-nums">
        {formattedStep}
      </span>

      <h3 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-text sm:text-[2rem]">
        {title}
      </h3>

      <p className="text-body mt-4 text-text-secondary">
        {description}
      </p>
    </article>
  );
}

export default AppraochCards;
