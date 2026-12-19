// app/components/approach/ApproachHeroSection.tsx


import React from 'react'

const ApproachHeroSection = () => {
  return (
   <section className="w-full bg-background border-b border-border section-padding">
      <div className="mx-auto max-w-4xl text-center">
        {/* Eyebrow Label */}
        <p className="text-label mb-4 font-semibold uppercase tracking-[0.14em] text-accent">
          The Manokaaya Approach
        </p>

        {/* Main Heading */}
        <h1 className="text-hero font-serif font-medium text-text tracking-tight">
          The Manokaaya Approach
        </h1>

        {/* Subtext */}
        <p className="text-body mx-auto mt-6 max-w-2xl text-text-secondary">
          Manokaaya combines structured learning, guided Kumbhak practice and
          ongoing support to help participants build a regular and sustainable
          practice.
        </p>
      </div>
    </section>
  )
}

export default ApproachHeroSection