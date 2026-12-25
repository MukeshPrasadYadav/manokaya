// app/admin/layout.tsx
import type { ReactNode } from "react";
import { UserProvider } from "@/Context/UserContext";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
