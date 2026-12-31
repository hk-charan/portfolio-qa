import { requireAdmin } from "@/lib/supabase/auth";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return <AdminShell userEmail={user.email ?? "Admin"}>{children}</AdminShell>;
}
