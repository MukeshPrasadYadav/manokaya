// app/admin/login/page.tsx
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/Context/UserContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading: userLoading, refreshUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userLoading && user?.role === "ADMIN") {
      router.replace("/admin");
    }
  }, [router, user, userLoading]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setError(result.message ?? "Invalid email or password.");
        return;
      }

      const sessionUser = await refreshUser();
      if (sessionUser?.role !== "ADMIN") {
        setError("Admin access could not be verified.");
        return;
      }

      router.replace("/admin");
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16">
      <section className="w-full max-w-md rounded-2xl border border-border-light bg-surface p-6 shadow-lg sm:p-8">
        <p className="text-label font-semibold uppercase tracking-[0.2em] text-accent">
          Manokaaya Admin
        </p>
        <h1 className="mt-3 font-serif text-3xl font-medium text-text">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Use your administrator email and password to continue.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-sm font-medium text-text"
            >
              Email address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-sm font-medium text-text"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || userLoading}
            className="btn-primary w-full px-5 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
