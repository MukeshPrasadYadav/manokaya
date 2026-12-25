// app/admin/page.tsx
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import AdminDashboard from "./AdminDashboard";

export default async function AdminPage() {
  const sessionId = (await cookies()).get("sessionId")?.value;
  const user = await getSessionUser(sessionId);

  if (user?.role !== "ADMIN") {
    notFound();
  }

  return <AdminDashboard />;
}
