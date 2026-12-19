// app/resources/page.tsx
// app/Resources/page.tsx

import { ResourcesCards } from "../components/ResourcesCards";
import ResourcesHeroSection from "./ResourcesHeroSection";
import {
    FaFacebook,
    FaInstagram,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";

export default function ResourcesPage () {
    
    return (
        <main className="min-h-screen bg-[#fcfbf7]">
            <ResourcesHeroSection />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            <ResourcesCards
            icon={<FaYoutube />}
                title="YouTube"
                description="Watch teaching videos and introductory material from Manokaaya."
                link="https://www.youtube.com/@manokaayatherapies"
            />

            <ResourcesCards
            icon={<FaInstagram />}
                title="Instagram"
                description="Follow us on Instagram for updates and behind-the-scenes content."
                link="https://www.instagram.com/manokaayatherapies?igsh=OXU5NWhtNDhtMXdq"
            />
            <ResourcesCards
            icon={<FaFacebook />}
                title="Facebook"
                description="Connect with us on Facebook for the latest news and updates."
                link="https://www.facebook.com/manokaayatherapies/?rdid=kLhoBOoWIHWZyyp7"
            />
            
            <ResourcesCards
            icon={<FaWhatsapp />}
                title="WhatsApp channel"
                description="Chat with us on WhatsApp for quick support and inquiries."
                link="https://www.whatsapp.com/channel/0029VbAyR46FHWq7rDjz1P3z"
            />
    </div>
        </main>
    )
}