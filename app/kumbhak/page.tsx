// app/kumbhak/page.tsx
// app/Kumbhak/page.tsx

import KumbhakFAQSection from "../components/kumbhak/KumbhakFAQ";
import KumbhakHero from "../components/kumbhak/KumbhakHeroSection";
import WhatisKumbhak from "../components/kumbhak/WhatisKumbhak";

export default function KumbhakPage () {
    
    return (
       <main className="min-h-screen bg-[#fcfbf7]">
        <KumbhakHero />
        <WhatisKumbhak />
        <KumbhakFAQSection />
       </main>
    )
}