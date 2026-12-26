// app/page.tsx



import Footer from "./components/UpperFooter";
import Header from "./components/Header";
import HeroSection from "./components/home_page/HeroSection";
import IconsSection from "./components/home_page/IconsSection";
import TheApproachComponent from "./components/home_page/TheApproachComponent";
import SwamiAndExperiences from "./components/home_page/SwamiAndExperiences";
import BeginYourJourneyToday from "./components/home_page/BeginYourJourneyToday";
import MentalWellbeingAndApproach from "./components/kumbhak/MentalWellbeingAndApproach";
import WhatIsKumbhakTherepy from "./components/kumbhak/WhatIsKumbhakTherepy";

export default function Home() {
  return (
    <div className = "min-h-screen bg-background text-text">
    <HeroSection />
    <MentalWellbeingAndApproach />
    <WhatIsKumbhakTherepy />
    <BeginYourJourneyToday />
    </div>
  );
}
