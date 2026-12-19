// app/manokaya/page.tsx

import ManokayaHeroSection from "../components/Manokaya_page/ManokayaHeroSection";
import CardWithIcon from "../components/CardWithIcon";
import Container from "../components/Container";

import { SlBookOpen } from "react-icons/sl";
import { PiFlowerLotusBold, PiLeafBold } from "react-icons/pi";
import { GiInfinity } from "react-icons/gi";
import VisionMissionBrief from "../components/Manokaya_page/VisionMissionBrief";

export default function Manokaya() {
  return (
    <main className="min-h-screen bg-[#fcfbf7]">

      <ManokayaHeroSection />

      {/* Features Section */}
      <section className="w-full py-2">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6">

            <CardWithIcon
              title="Ancient Wisdom"
              description="Rooted in tradition and timeless knowledge."
              icon={<SlBookOpen size={32} color="#174d3c" />}
            />

            <CardWithIcon
              title="Modern Relevance"
              description="For today's world and modern lifestyles."
              icon={<PiFlowerLotusBold size={32} color="#174d3c" />}
            />

            <CardWithIcon
              title="Holistic Approach"
              description="Mind. Emotion. Body. In harmony."
              icon={<PiLeafBold size={32} color="#174d3c" />}
            />

            <CardWithIcon
              title="Accessible Practice"
              description="For all sincere seekers."
              icon={<GiInfinity size={32} color="#174d3c" />}
            />

          </div>
        </Container>
      </section>

      <VisionMissionBrief />

{/* lower section with button */}
      <div className = "w-full items-center bg-primary-dark px-4 py-5 flex justify-around ">
            <div className ="flex flex-col text-white">
                <h2>
                    &quot;Disclipline today <br/> A calmer tommorow&quot;
                </h2>
                <p>
                    The first step towards a calmer,healthier and happier you.
                </p>

            </div>

            <button className = "bg-white text-green-950 px-4 py-2 cursor-pointer rounded-md hover:bg-primary-hover transition-all duration-300">
                Book a session
            </button>
            
        </div>

    </main>
  );
}
