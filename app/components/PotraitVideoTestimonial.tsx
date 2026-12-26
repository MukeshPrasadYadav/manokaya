// app/components/PortraitVideoTestimonial.tsx
"use client";

import React, { useMemo } from "react";

interface VideoTestimonialCardProps {
  video: string;
  className?: string;
}

type CloudinaryParts = {
  cloudName: string;
  publicId: string;
};

function parseCloudinaryEmbed(input: string): CloudinaryParts | null {
  try {
    const url = new URL(input);
    if (!url.hostname.includes("player.cloudinary.com")) return null;

    const cloudName = url.searchParams.get("cloud_name");
    const publicId = url.searchParams.get("public_id");
    if (!cloudName || !publicId) return null;

    return { cloudName, publicId };
  } catch {
    return null;
  }
}

export function PortraitVideoTestimonialCard({
  video,
  className = "",
}: VideoTestimonialCardProps) {
  const cloudinary = useMemo(() => parseCloudinaryEmbed(video), [video]);

  const videoSrc = cloudinary
    ? `https://res.cloudinary.com/${cloudinary.cloudName}/video/upload/f_auto,q_auto,c_fill,ar_9:16,w_720/${cloudinary.publicId}.mp4`
    : null;

  const posterSrc = cloudinary
    ? `https://res.cloudinary.com/${cloudinary.cloudName}/video/upload/so_0,f_auto,q_auto,c_fill,ar_9:16,w_720/${cloudinary.publicId}.jpg`
    : undefined;

  return (
    <article
      className={`mx-auto w-full max-w-[360px] overflow-hidden rounded-[24px] border border-[#d9dfd8] bg-white shadow-[0_8px_24px_rgba(38,51,45,0.08)] ${className}`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#26332d]">
        {videoSrc ? (
          <video
            src={videoSrc}
            poster={posterSrc}
            controls
            playsInline
            preload="metadata"
            className="block h-full w-full object-cover"
          />
        ) : (
          <iframe
            src={video}
            title="Portrait video testimonial"
            loading="lazy"
            className="absolute inset-0 block h-full w-full border-0"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </article>
  );
}
