
"use client";

import React, {
  Suspense,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useUser } from "@/Context/UserContext";

interface EnquiryDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
  date: string;
}

// Main page wrapper
export default function EnquiryDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F7F4ED]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E5E0D5] border-t-[#496B5B]" />

            <p className="text-sm text-[#777D76]">
              Loading enquiry details...
            </p>
          </div>
        </main>
      }
    >
      <EnquiryDetailsContent />
    </Suspense>
  );
}

// Component that accesses runtime URL parameters
function EnquiryDetailsContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const { user, loading: authLoading } = useUser();

  const [enquiry, setEnquiry] = useState<EnquiryDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (user?.role !== "ADMIN") {
      setIsLoading(false);
      return;
    }

    if (!id) {
      setIsLoading(false);
      setError("Invalid enquiry ID.");
      return;
    }

    const controller = new AbortController();

    const fetchDetails = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          `/api/Enquires/${encodeURIComponent(id)}`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
            signal: controller.signal,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to load enquiry."
          );
        }

        setEnquiry(result as EnquiryDetails);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void fetchDetails();

    return () => controller.abort();
  }, [id, authLoading, user?.role]);

  if (authLoading || isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F4ED]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E5E0D5] border-t-[#496B5B]" />

          <p className="text-sm text-[#777D76]">
            Loading enquiry details...
          </p>
        </div>
      </main>
    );
  }

  if (user?.role !== "ADMIN") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F4ED]">
        <p className="text-sm text-[#777D76]">
          Admin access could not be verified.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl space-y-7">

        {/* Back Navigation */}
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#496B5B] transition hover:text-[#C98970]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
            <path d="M20 12H9" />
          </svg>

          Back to Enquiries
        </Link>

        {/* Page Header */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C98970]">
            Manokaaya Admin
          </p>

          <h1 className="mt-2 font-serif text-3xl text-[#354F43] sm:text-4xl">
            Enquiry Details
          </h1>

          <p className="mt-2 text-sm text-[#777D76]">
            View the complete information submitted by the visitor.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-white p-6">
            <p className="text-sm text-red-600">{error}</p>

            <Link
              href="/admin"
              className="mt-4 inline-block text-sm font-medium text-[#496B5B] underline"
            >
              Return to enquiries
            </Link>
          </div>
        )}

        {/* Enquiry Details */}
        {enquiry && !error && (
          <div className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-sm">

            {/* Card Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAE6DD] bg-[#FDFCFA] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#888D85]">
                  Enquiry submitted by
                </p>

                <h2 className="mt-2 font-serif text-2xl text-[#354F43]">
                  {enquiry.name}
                </h2>
              </div>

              <span className="inline-flex w-fit items-center rounded-full border border-[#E5E8DF] bg-[#F2F5F0] px-4 py-2 text-xs font-medium text-[#496B5B]">
                {enquiry.course || "General Enquiry"}
              </span>
            </div>

            <div className="space-y-7 p-6 sm:p-8">

              {/* Contact Information */}
              <section>
                <h3 className="mb-5 font-serif text-lg text-[#354F43]">
                  Contact Information
                </h3>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <DetailField label="Full Name" value={enquiry.name} />
                  <DetailField label="Email Address" value={enquiry.email} />
                  <DetailField label="Phone Number" value={enquiry.phone} />
                  <DetailField label="Therapy / Course" value={enquiry.course} />
                </div>
              </section>

              <div className="border-t border-[#EAE6DD]" />

              {/* Enquiry Message */}
              <section>
                <h3 className="mb-4 font-serif text-lg text-[#354F43]">
                  Enquiry Message
                </h3>

                <div className="rounded-xl border border-[#E5E0D5] bg-[#FDFCFA] p-5 sm:p-6">
                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#666F67]">
                    {enquiry.message || "No message provided."}
                  </p>
                </div>
              </section>

              <div className="border-t border-[#EAE6DD]" />

              {/* Submission Information */}
              <section className="space-y-5">
                <h3 className="font-serif text-lg text-[#354F43]">
                  Submission Information
                </h3>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#888D85]">
                    Enquiry ID
                  </p>

                  <p className="mt-2 break-all rounded-lg bg-[#F7F4ED] p-3 font-mono text-xs text-[#496B5B]">
                    {enquiry.id}
                  </p>
                </div>

                <DetailField
                  label="Submitted On"
                  value={new Date(enquiry.date).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                />
              </section>
            </div>
          </div>
        )}

        <p className="text-center text-xs text-[#999D95]">
          © Manokaaya · Admin Dashboard
        </p>
      </div>
    </main>
  );
}

// Reusable Detail Field
function DetailField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-[#888D85]">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-medium text-[#354F43]">
        {value || "Not provided"}
      </p>
    </div>
  );
}
