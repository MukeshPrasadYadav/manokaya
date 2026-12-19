// app/Approach/page.tsx

import ApproachHeroSection from "../components/approach/ApproachHeroSection";
import PracticeSection from "../components/approach/PracticeSection";
import SupportSection from "../components/approach/SupportSection";


export default function ApproachPage(){
    return(
        <main className="min-h-screen">
            <ApproachHeroSection />
            <PracticeSection />
            <SupportSection />

        </main>
    )

}