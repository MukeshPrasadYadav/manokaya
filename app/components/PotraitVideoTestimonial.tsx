
"use client";

import React from "react";

interface VideoTestimonialCardProps {
  video: string;
  className?: string;
}

export function PotraitVideoTestimonialCard({
  video,
  className = "",
}: VideoTestimonialCardProps) {
  return (
    <article
      className={`mx-auto w-full max-w-[360px] overflow-hidden rounded-[24px] border border-[#d9dfd8] bg-white shadow-[0_8px_24px_rgba(38,51,45,0.08)] ${className}`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#26332d]">
        <iframe
          src={video}
          title="Portrait video testimonial"
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </article>
  );
}
