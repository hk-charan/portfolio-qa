import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export function isAuthorizedAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const configuredAdmin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!configuredAdmin) return true;
  return email.trim().toLowerCase() === configuredAdmin;
}

export async function getAdminUser() {
  const supabase = await createClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;
  if (!isAuthorizedAdminEmail(user.email)) return null;

  return user;
}

export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}

export async function verifyAdminApiRequest() {
  const user = await getAdminUser();
  if (!user) {
    return { authorized: false as const, user: null };
  }
  return { authorized: true as const, user };
}
