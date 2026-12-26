// app/experiences/page.tsx
import { PortraitVideoTestimonialCard,  } from "../components/PotraitVideoTestimonial";
import { TestimonialCard } from "../components/TestimonialCard";
import { VideoTestimonialCard } from "../components/VideoTestimonialCard";

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen">
      {/* Video Testimonials Section (soft sage background) */}
     <section className="w-full bg-surface py-14 sm:py-16">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <h2 className="mb-8 font-serif text-2xl font-semibold text-[#26332d] sm:text-3xl">
      Video Testimonials
    </h2>

<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-3 ">
  <VideoTestimonialCard
  video="https://res.cloudinary.com/qh1av2xu/video/upload/v1798304516/WhatsApp_Video_2026-12-16_at_12.32.31_PM.mp4"
   />
</div>


    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <PortraitVideoTestimonialCard
        video="https://player.cloudinary.com/embed/?cloud_name=qh1av2xu&public_id=Reel_03"
      />
      <PortraitVideoTestimonialCard
        video="https://player.cloudinary.com/embed/?cloud_name=qh1av2xu&public_id=Reel_04"
      />
      <PortraitVideoTestimonialCard
        video="https://player.cloudinary.com/embed/?cloud_name=qh1av2xu&public_id=Reel_04_1_1"
      />
    </div>
  </div>
</section>


      {/* Text Testimonials Section (warm cream background) */}
      <section className="w-full border-t border-[#eae5dc] bg-[#f7f4ed] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-2xl font-semibold text-[#26332d] sm:text-3xl">
            Written Experiences
          </h2>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            <TestimonialCard
              name="Rishabh Batra"
              rating={5}
              className="h-full max-w-none"
              description="My name is Rishabh Batra, I am 28 years old and I live in NewZeland my background is of that with autism and adhd and recently ocd with lower back pain which has caused few challanges in my life but i have managed to overcome them with the help of kumbhak . Kumbhak has really helped me in the present and bought my kind mind back when it wandered off sonce due to my conditions my mind was always on so this therey really helped me ."
            />

            <TestimonialCard
              name="Eshita Ladkat"
              rating={4.5}
              className="h-full max-w-none"
              description="Namaste , I am Eshita Ladkat. I recently completed the Manokaaya Therapies course. Before joining this program. I was struggling with mood swings, overthinking, lack of energy and anxiety with palpitations. With just one and half months, I experienced great relief my energy levels improved , my thoughts became more balanced my axniety with palpitations have reduced. I feel much stronger and healthier overall. I am deeply thankful to swamiji for introducing this wonderful Manokaaya therepy course, and to our mentor saumyaji for helping us throughout the course. Thank you very much."
            />

            <TestimonialCard
              name="MT Alpana"
              rating={4}
              className="h-full max-w-none"
              description="Its a MUST course for everyone! Extremely helpful in understanding one's thought process and how to break the non-productive patterns of thinking. This has brought down sluggishness and improved energy and engagement with activities. Brings refreshing changes in mindset and generating happiness in routine life and dealing with burn-out phases, anxiety and stress. The practices taught are extremely simple to follow and doesn't take much time. And, therefore very helpful for everyone who struggle with following consistency in daily practices. Within just a month of practicing, experienced significant results. The explanations by Swamiji brings out better understanding of nature of human mind and eliminate lot of myths and wrong approaches towards building health"
            />

            
          </div>
        </div>
      </section>
    </main>
  );
}
