// app/components/UpperFooter.tsx

import Image from "next/image";
import SocialIcons from "./SocailIcons";
import {
    FaFacebook,
    FaInstagram,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";
import Link from "next/link";
import { siteLinks } from "./navigation";

export default function UpperFooter() {
    return (
        <footer className="w-full bg-[#faf9f4] text-[#153d39] border-t border-[#e2e0d8]">

            <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-5">

                <div className="flex flex-col lg:flex-row items-center justify-between gap-7">

                    {/* Logo Section */}
                    <div className="shrink-0">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/logo.png"
                                alt="Manokaaya Therapies"
                                width={65}
                                height={65}
                                priority
                                className="object-contain"
                            />

                            <div className="flex flex-col">
                                <span className="font-semibold text-[16px] text-[#172c28]">
                                    Manokaaya Therapies
                                </span>
                                <span className="text-sm text-center">
                                    सर्वं बुद्ध निरामयः
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Navigation Section */}
                    <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">

                        {siteLinks.map((link, index) => (
                            <div key={link.name} className="flex items-center gap-3">

                                <Link
                                    href={link.href}
                                    className="text-[12px] whitespace-nowrap hover:text-[#b78b32] transition-colors"
                                >
                                    {link.name}
                                </Link>

                                {index !== siteLinks.length - 1 && (
                                    <span className="text-[#a9a99d] text-xs">
                                        |
                                    </span>
                                )}

                            </div>
                        ))}

                    </nav>

                    {/* Social Icons Section */}
                    <div className="flex flex-col items-center lg:items-end shrink-0 gap-2">

                        <div className="flex items-center gap-3">

                            <SocialIcons href="https://www.youtube.com/@manokaayatherapies" label="YouTube">
                                <FaYoutube size={19} />
                            </SocialIcons>

                            <SocialIcons href="https://www.instagram.com/manokaayatherapies?igsh=OXU5NWhtNDhtMXdq" label="Instagram">
                                <FaInstagram size={19} />
                            </SocialIcons>

                            <SocialIcons href="https://www.facebook.com/manokaayatherapies/?rdid=kLhoBOoWIHWZyyp7" label="Facebook">
                                <FaFacebook size={19} />
                            </SocialIcons>

                            <SocialIcons href="https://www.whatsapp.com/channel/0029VbAyR46FHWq7rDjz1P3z" label="WhatsApp">
                                <FaWhatsapp size={19} />
                            </SocialIcons>

                            

                        </div>

                        <h2 className="text-[10px] tracking-[1.5px] font-bold whitespace-nowrap">
                            A CALMER MIND. A BRIGHTER YOU.
                        </h2>

                    </div>

                </div>

            </div>
        </footer>
    );
}
