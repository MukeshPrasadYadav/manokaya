// app/components/Header/page.tsx



"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  "Home",
  "Manokaaya",
  "Approach",
  "Kumbhak",
  "About Swamiji",
  "Resources",
  "Experiences",
  "Connect",
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background text-text">

      {/* Navigation */}
      <nav className="relative z-50 mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between px-5 md:px-10 lg:px-16">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
          src = "/logo.png"
          alt="Logo"
          width={100}
          height={100}
          priority
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link}
              href={
                link === "Home"
                  ? "/"
                  : `/${link.toLowerCase().replaceAll(" ", "-")}`
              }
              className={`relative whitespace-nowrap text-[12px] transition-colors hover:text-link-hover
                ${link === "Home" ? "font-semibold after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:bg-primary-dark" : ""}`}
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden items-center gap-6 xl:flex">
          <Link
            href="/book-session"
            className="rounded-md bg-button-primary px-6 py-3 text-xs font-medium text-text-inverse transition hover:bg-button-hover"
          >
            Book a Session
          </Link>

          <button aria-label="Search" className="text-xl text-text cursor-pointer transition hover:text-link-hover      ">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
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
            {navLinks.map((link) => (
              <Link
                key={link}
                href={link === "Home" ? "/" : `/${link.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm hover:text-link-hover"
              >
                {link}
              </Link>
            ))}

            <Link
              href="/book-session"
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
