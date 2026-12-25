// app/kumbhak/page.tsx
// app/Kumbhak/page.tsx

import KumbhakFAQSection from "../components/kumbhak/KumbhakFAQ";
import KumbhakHero from "../components/kumbhak/KumbhakHeroSection";
import WhatIsKumbhakTherepy from "../components/kumbhak/WhatIsKumbhakTherepy";

export default function KumbhakPage () {
    
    return (
       <main className="min-h-screen bg-background">
        <KumbhakHero />
        <WhatIsKumbhakTherepy />
        <KumbhakFAQSection />
       </main>
    )
}