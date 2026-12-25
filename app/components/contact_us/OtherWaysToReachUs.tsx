// app/components/contact_us/OtherWaysToReachUs.tsx
// app/components/contact_us/OtherWaysToReachUs.tsx

"use client";

import { Phone, Mail, Share2, MessageCircle } from "lucide-react";

const PHONE_NUMBER = "+919972879127";
const EMAIL_ADDRESS = "contactus@manokaayatherapies.com";
const WHATSAPP_URL = `https://wa.me/919972879127?text=${encodeURIComponent(
  "Hello Manokaaya Therapies, I have a quick question regarding your programmes."
)}`;

export default function OtherWaysToReachUs() {
  return (
    <section
      id="other-ways"
      className="w-full scroll-mt-24 bg-background-soft px-4 py-16 sm:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="text-label font-semibold uppercase tracking-[0.2em] text-primary">
            Other Ways to Reach Us
          </span>
          <h2 className="mt-3 font-serif text-section font-medium tracking-tight text-text">
            Connect With Our Team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Choose the way that feels easiest. We&apos;ll be glad to hear from
            you.
          </p>
        </div>

        {/* Contact Method Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Phone / WhatsApp */}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="group flex items-start gap-4 rounded-xl border border-border-light bg-surface p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background-soft text-primary transition-colors group-hover:bg-primary group-hover:text-surface">
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Phone
              </p>
              <p className="mt-1 break-all text-sm font-medium text-text group-hover:text-primary">
                {PHONE_NUMBER}
              </p>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="group flex items-start gap-4 rounded-xl border border-border-light bg-surface p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background-soft text-primary transition-colors group-hover:bg-primary group-hover:text-surface">
              <Mail className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Email
              </p>
              <p className="mt-1 break-all text-sm font-medium text-text group-hover:text-primary">
                {EMAIL_ADDRESS}
              </p>
            </div>
          </a>

          {/* Follow Us */}
          <div className="flex items-start gap-4 rounded-xl border border-border-light bg-surface p-5 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background-soft text-primary">
              <Share2 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Follow Us
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-text">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary hover:underline"
                >
                  Instagram
                </a>
                <span className="text-text-muted">|</span>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary hover:underline"
                >
                  Facebook
                </a>
                <span className="text-text-muted">|</span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary hover:underline"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Quick Question / WhatsApp CTA */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-border-light bg-surface p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background-soft text-primary">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Have a quick question?
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  Reach out directly for fast assistance.
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex w-full items-center justify-center rounded-md px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-95"
            >
              Chat With Us on WhatsApp
            </a>
          </div>
        </div>

        {/* Disclaimer / Note Beneath */}
        <div className="mt-8 rounded-xl border border-border-light bg-background-soft p-5 text-center sm:p-6">
          <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
            Manokaaya Therapies offers a structured, complementary
            breathwork-based programme. It is not a substitute for medical
            diagnosis, psychiatric care, psychotherapy or prescribed treatment.
            Participation is subject to individual suitability and safety
            assessment. In an emergency or mental health crisis, please seek
            immediate professional medical support.
          </p>
        </div>
      </div>
    </section>
  );
}
