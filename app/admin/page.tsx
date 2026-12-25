// app/admin/page.tsx

import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import AdminDashboard from "./AdminDashboard";

async function AdminContent() {
  const sessionId = (await cookies()).get("sessionId")?.value;
  const user = await getSessionUser(sessionId);

  if (user?.role !== "ADMIN") {
    notFound();
  }

  return <AdminDashboard />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F7F4ED]">
          <p className="text-sm text-[#777D76]">
            Verifying admin access...
          </p>
        </main>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
