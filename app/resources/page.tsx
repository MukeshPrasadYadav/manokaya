
import { ResourcesCards } from "../components/ResourcesCards";
import ResourcesHeroSection from "./ResourcesHeroSection";

import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

const youtubeVideos = [
  {
    title: "Manokaaya Introduction",
    videoId: "Mg3AHpozKz8",
  },
  {
    title: "Therapy Introduction",
    videoId: "NJgVzqFB9j4",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#fcfbf7]">
      <ResourcesHeroSection />

      {/* YouTube Videos */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
            Explore Our Videos
          </h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Watch our videos to learn more about Manokaaya and our therapies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {youtubeVideos.map((video) => (
            <div
              key={video.videoId}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              
            </div>
          ))}
        </div>
      </section>

      {/* Social Media Cards */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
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
      </section>
    </main>
  );
}
