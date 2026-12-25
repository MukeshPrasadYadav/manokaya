// app/about_Swami_ji/page.tsx
// app/About_Swami_ji/page.tsx

import SwamyHeroSection from "../components/about_swami_ji/AboutSwamiJiHeroSection";
import SwamyJourneySection from "../components/about_swami_ji/SwamyJourneySection";


export default function AboutSwamijiPage(){
    return(
        <main className="min-h-screen">
            <SwamyHeroSection />
            <SwamyJourneySection />

        </main>
    )

}