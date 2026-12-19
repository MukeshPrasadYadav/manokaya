// app/components/LowerFooter.tsx

import Link from "next/link";

export default function LowerFooter() {
    return (
        <div className="w-full bg-[#faf9f4] border-t border-[#e2e0d8]">

            <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-4">

                <div className="flex flex-col md:flex-row items-center justify-between gap-3">

                    {/* Copyright */}
                    <p className="text-[11px] text-[#53615c] text-center md:text-left">
                        © 2024 Manokaaya Therapies. All Rights Reserved.
                    </p>

                    {/* Legal Links */}
                    <div className="flex items-center gap-3 text-[11px] text-[#53615c]">

                        <Link
                            href="/privacy-policy"
                            className="hover:text-[#b78b32] transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <span className="text-[#aaa99e]">|</span>

                        <Link
                            href="/terms-and-conditions"
                            className="hover:text-[#b78b32] transition-colors"
                        >
                            Terms & Conditions
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}
