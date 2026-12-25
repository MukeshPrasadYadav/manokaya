// app/components/VideoTestimonialCard.tsx

// app/components/VideoTestimonialCard.tsx
"use client";

import React from "react";

interface VideoTestimonialCardProps {
  video: string;
  poster?: string;
  className?: string;
}

export function VideoTestimonialCard({
  video,
  poster,
  className = "",
}: VideoTestimonialCardProps) {
  return (
    <article
      className={`h-full w-full overflow-hidden rounded-[20px] border border-[#d9dfd8] bg-white shadow-[0_6px_18px_rgba(38,51,45,0.06)] ${className}`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#26332d]">
        <video
          src={video}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label="Video testimonial"
          className="h-full w-full object-cover"
        />
      </div>
    </article>
  );
}
