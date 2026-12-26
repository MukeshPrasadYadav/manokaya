// app/components/Header.tsx
// app/components/Header/page.tsx



"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { bookingHref, siteLinks } from "./navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background/10 text-text">

      {/* Navigation */}
      <nav className="relative z-50 mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between px-5 md:px-10 lg:px-16">

        {/* Logo */}
  <Link href="/" className="flex shrink-0 items-center">
  <Image
    src="https://res.cloudinary.com/qh1av2xu/image/upload/v1798198513/logo.webp"
    alt="Logo"
    width={150}
    height={150}
    priority
    className="h-auto w-[100px] sm:w-[115px] lg:w-[130px] object-contain"
  />
</Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {siteLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm transition-colors hover:text-link-hover"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden items-center gap-6 xl:flex">
          <Link
            href="/contact"
            className="rounded-md bg-button-primary px-6 py-3 text-xs font-medium text-text-inverse transition hover:bg-button-hover"
          >
            Book a Session
          </Link>

          
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md p-2 xl:hidden"
          aria-label="Toggle navigation"
        >
          <svg
            width="27"
            height="27"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            {menuOpen ? (
              <path d="m18 6-12 12M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute left-0 z-50 w-full border-t border-border bg-background px-6 py-5 shadow-lg xl:hidden">
          <div className="flex flex-col gap-4">
            {siteLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm hover:text-link-hover"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href={bookingHref}
              className="mt-2 rounded-md bg-button-primary px-5 py-3 text-center text-sm text-text-inverse"
            >
              Book a Session
            </Link>
          </div>
        </div>
      )}


    </header>
  );
}
