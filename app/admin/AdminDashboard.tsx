// app/admin/AdminDashboard.tsx

"use client";

import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import Link from "next/link";
import { useUser } from "@/Context/UserContext";

interface TherapyEnquiry {
  id: string;
  name: string;
  contactNumber: string;
  email: string;
  therapyType: string;
  createdAt: string;
}

interface EnquiryResponse {
  data: TherapyEnquiry[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export default function TherapyEnquiriesPage() {
  const { user, loading: authLoading } = useUser();

  const [enquiries, setEnquiries] = useState<TherapyEnquiry[]>([]);

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setIsLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (fromDate) {
          params.set("from", fromDate);
        }

        if (toDate) {
          params.set("to", toDate);
        }

        const response = await fetch(
          `/api/Enquires?${params.toString()}`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
            signal,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load enquiries."
          );
        }

        const data = result as EnquiryResponse;

        setEnquiries(data.data);
        setTotal(data.pagination.total);
        setTotalPages(data.pagination.totalPages);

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
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [page, limit, search, fromDate, toDate]
  );

  // Debounced API request.
  useEffect(() => {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      void fetchEnquiries(controller.signal);
    }, 350);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [fetchEnquiries]);

  // Clear filters.
  const clearFilters = () => {
    setSearch("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  // CSV export of current page.
  const handleDownload = () => {
    if (!enquiries.length) return;

    const headers = [
      "ID",
      "Name",
      "Contact Number",
      "Email",
      "Therapy Type",
      "Submitted At",
    ];

    const escapeCSV = (value: string | number) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = enquiries.map((item) =>
      [
        item.id,
        item.name,
        item.contactNumber,
        item.email,
        item.therapyType,
        new Date(item.createdAt).toLocaleDateString("en-IN"),
      ]
        .map(escapeCSV)
        .join(",")
    );

    const csvContent = [
      headers.join(","),
      ...rows,
    ].join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `manokaaya-enquiries-${new Date()
      .toISOString()
      .split("T")[0]}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F4ED]">
        <p className="text-sm text-[#777D76]">
          Verifying admin access...
        </p>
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

  const firstRecord =
    total === 0 ? 0 : (page - 1) * limit + 1;

  const lastRecord = Math.min(page * limit, total);

  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-8 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C98970]">
              Manokaaya Admin
            </p>

            <h1 className="mt-2 font-serif text-3xl text-[#354F43] sm:text-4xl">
              Therapy Enquiries
            </h1>

            <p className="mt-2 text-sm text-[#777D76]">
              Manage and view all your therapy enquiries.
            </p>
          </div>

          <div className="rounded-xl border border-[#E5E0D5] bg-white px-6 py-4 shadow-sm">
            <p className="text-xs text-[#888D85]">
              Matching Enquiries
            </p>

            <p className="mt-1 text-2xl font-semibold text-[#496B5B]">
              {isLoading ? "—" : total}
            </p>
          </div>

        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <SummaryCard
            label="Matching Enquiries"
            value={isLoading ? "—" : total}
            icon="users"
          />

          <SummaryCard
            label="Current Page"
            value={isLoading ? "—" : enquiries.length}
            icon="layers"
          />

          <SummaryCard
            label="Total Pages"
            value={isLoading ? "—" : totalPages}
            icon="list-filter"
          />

        </div>

        {/* Main Section */}
        <section className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-sm">

          {/* Toolbar */}
          <div className="border-b border-[#EAE6DD] p-5 sm:p-6">

            <div className="mb-6">
              <h2 className="font-serif text-xl text-[#354F43]">
                All Enquiries
              </h2>

              <p className="mt-1 text-sm text-[#888D85]">
                Search, filter and view individual enquiries.
              </p>
            </div>

            <div className="flex flex-col gap-4">

              {/* Search and Export */}
              <div className="flex flex-col gap-3 sm:flex-row">

                <div className="relative flex-1">

                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>

                  <input
                    type="text"
                    placeholder="Search by name, phone or email..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-lg border border-[#E5E0D5] bg-[#FDFCFA] py-2.5 pl-9 pr-4 text-sm text-[#354F43] outline-none transition focus:border-[#496B5B]"
                  />

                </div>

                <button
                  onClick={handleDownload}
                  disabled={!enquiries.length || isLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#496B5B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3C594B] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>

                  Export CSV
                </button>

              </div>

              {/* Date Filters */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#777D76]">
                    From Date
                  </label>

                  <input
                    type="date"
                    value={fromDate}
                    max={toDate || undefined}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      setPage(1);
                    }}
                    className="rounded-lg border border-[#E5E0D5] bg-[#FDFCFA] px-4 py-2.5 text-sm text-[#496B5B] outline-none focus:border-[#496B5B]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#777D76]">
                    To Date
                  </label>

                  <input
                    type="date"
                    value={toDate}
                    min={fromDate || undefined}
                    onChange={(e) => {
                      setToDate(e.target.value);
                      setPage(1);
                    }}
                    className="rounded-lg border border-[#E5E0D5] bg-[#FDFCFA] px-4 py-2.5 text-sm text-[#496B5B] outline-none focus:border-[#496B5B]"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="w-full rounded-lg border border-[#E5E0D5] px-5 py-2.5 text-sm font-medium text-[#C98970] transition hover:bg-[#FDFCFA] sm:w-auto"
                  >
                    Clear Filters
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-3 py-20">

              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E5E0D5] border-t-[#496B5B]" />

              <p className="text-sm text-[#888D85]">
                Loading enquiries...
              </p>

            </div>
          )}

          {/* Error */}
          {error && !isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 py-16">

              <p className="text-sm text-red-600">
                {error}
              </p>

              <button
                onClick={() => void fetchEnquiries()}
                className="rounded-lg bg-[#496B5B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3C594B]"
              >
                Try Again
              </button>

            </div>
          )}

          {/* Table */}
          {!isLoading && !error && (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px] border-collapse text-left">

                <thead>
                  <tr className="bg-[#F9F8F4]">

                    {[
                      "Name",
                      "Contact Number",
                      "Email Address",
                      "Therapy Type",
                      "Submitted At",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777D76]"
                      >
                        {heading}
                      </th>
                    ))}

                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0EDE6]">

                  {enquiries.length > 0 ? (

                    enquiries.map((item) => (

                      <tr
                        key={item.id}
                        onClick={() => {
                          window.location.href =
                            `/admin/enquiries/${item.id}`;
                        }}
                        className="cursor-pointer transition hover:bg-[#FDFCFA]"
                      >

                        <td className="px-6 py-5">
                          <span className="font-medium text-[#354F43]">
                            {item.name}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-[#666F67]">
                          {item.contactNumber}
                        </td>

                        <td className="px-6 py-5 text-sm text-[#666F67]">
                          {item.email}
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex rounded-full border border-[#E5E8DF] bg-[#F2F5F0] px-3 py-1.5 text-xs font-medium text-[#496B5B]">
                            {item.therapyType}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-[#666F67]">
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-16 text-center text-sm text-[#888D85]"
                      >
                        No enquiries found. Try changing your filters.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>
          )}

          {/* Pagination */}
          {!isLoading && !error && (

            <div className="flex flex-col justify-between gap-4 border-t border-[#EAE6DD] px-5 py-5 sm:flex-row sm:items-center sm:px-6">

              <div className="text-sm text-[#777D76]">
                Showing{" "}
                <span className="font-medium text-[#354F43]">
                  {firstRecord} - {lastRecord}
                </span>
                {" of "}
                <span className="font-medium text-[#354F43]">
                  {total}
                </span>
                {" enquiries"}
              </div>

              <div className="flex flex-wrap items-center gap-3">

                <select
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value));
                    setPage(1);
                  }}
                  className="rounded-lg border border-[#E5E0D5] bg-[#FDFCFA] px-3 py-2 text-sm text-[#496B5B] outline-none"
                >
                  <option value={10}>10 / page</option>
                  <option value={20}>20 / page</option>
                  <option value={50}>50 / page</option>
                  <option value={100}>100 / page</option>
                </select>

                <button
                  type="button"
                  disabled={page <= 1 || isLoading}
                  onClick={() => setPage((prev) => prev - 1)}
                  className="rounded-lg border border-[#E5E0D5] px-4 py-2 text-sm text-[#496B5B] transition hover:bg-[#F7F4ED] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm font-medium text-[#354F43]">
                  {page} / {Math.max(totalPages, 1)}
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages || isLoading}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="rounded-lg border border-[#E5E0D5] px-4 py-2 text-sm text-[#496B5B] transition hover:bg-[#F7F4ED] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>

            </div>
          )}

        </section>

        <p className="text-center text-xs text-[#999D95]">
          © Manokaaya · Admin Dashboard
        </p>

      </div>
    </main>
  );
}

// Summary Card
function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: string;
}) {
  const icons: Record<string, React.ReactNode> = {
    users: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
        <path d="M16 4.5a4 4 0 0 1 0 7.5" />
        <path d="M21 21v-2a6 6 0 0 0-4-5.65" />
      </>
    ),

    layers: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </>
    ),

    "list-filter": (
      <>
        <path d="M4 6h16" />
        <path d="M7 12h10" />
        <path d="M10 18h4" />
      </>
    ),
  };

  return (
    <div className="rounded-2xl border border-[#E5E0D5] bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <p className="text-sm text-[#777D76]">
          {label}
        </p>

        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C98970"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icons[icon]}
        </svg>

      </div>

      <p className="mt-4 font-serif text-3xl text-[#496B5B]">
        {value}
      </p>

    </div>
  );
}
