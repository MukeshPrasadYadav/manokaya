// app/experiences/page.tsx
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <VideoTestimonialCard
              name="Eshita Ladkat"
              video="/videos/chicago_manokaaya.mp4"
            />
            <VideoTestimonialCard
              name="Rishabh Batra"
              video="/videos/chicago_manokaaya.mp4"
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
              description="Namaste , I am Eshita Ladkat. I recently completed the Manokaaya Therepies course. Before joining this program. I was struggling with mood swings, overthinking, lack of energy and anxiety with palpitations. WIth just one and half months, I experienced great releif my energy levels imporved , my thoughts became more balanced, my axniety with palpitations have reduced. I feel much stronger and healthier overall. I am deeply thankful to swamiji for introducing this wonderful Manokaaya therepy course, and to our mentor saumyaji for helping us throughout the course. Thank you very much."
            />

            <TestimonialCard
              name="Pulak Moy Roy"
              rating={4}
              className="h-full max-w-none"
              description="I had an ILD problem for the past 16 years. I live on the 1st floor so earlier I cannot use to go upstairs even once or twice a day but afte doing kumbhak I can do it easily. I have benefited a lot from kumbhak and would like to recommend it to everyone who wants to live a life without diseases."
            />

            
          </div>
        </div>
      </section>
    </main>
  );
}
