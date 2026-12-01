import { createAdminSupabase } from "@/lib/supabase/admin";
type InviteUser = { email_confirmed_at?: string | null; last_sign_in_at?: string | null } | null;
export async function resolveInviteStatus(
  admin: ReturnType<typeof createAdminSupabase>,
  row: Record<string, unknown>,
  legacy: boolean,
  user: InviteUser | undefined,
): Promise<"pending" | "active"> {
  const emailConfirmed = Boolean(user?.email_confirmed_at || user?.last_sign_in_at);
  const storedStatus = String(row.invite_status || "active");
  if (legacy || storedStatus !== "pending") return "active";
  if (!emailConfirmed) return "pending";
  try {
    await admin.from("memberships").update({ invite_status: "active" }).eq("id", String(row.id));
  } catch {
    /* ignore */
  }
  return "active";
}
