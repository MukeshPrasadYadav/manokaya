// app/components/VideoTestimonialCard.tsx
"use client";

import React from "react";

interface VideoTestimonialCardProps {
  name: string;
  video: string;
  poster?: string;
  className?: string;
}

export function VideoTestimonialCard({
  name,
  video,
  poster,
  className = "",
}: VideoTestimonialCardProps) {
  return (
    <article
      className={`flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-[#d9dfd8] bg-white shadow-[0_6px_18px_rgba(38,51,45,0.06)] ${className}`}
    >
      {/* Video */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#26332d]">
        <video
          src={video}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={`${name} video testimonial`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Name only */}
      <div className="px-5 py-4 text-center">
        <p className="truncate text-sm font-semibold text-[#26332d]">{name}</p>
      </div>
    </article>
  );
}
