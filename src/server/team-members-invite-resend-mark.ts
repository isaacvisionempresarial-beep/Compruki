import type { createAdminSupabase } from "@/lib/supabase/admin";

export async function markInvitePending(
  admin: ReturnType<typeof createAdminSupabase>,
  membershipId: string,
  email: string,
) {
  try {
    await admin
      .from("memberships")
      .update({
        invite_status: "pending",
        invited_email: email,
        invited_at: new Date().toISOString(),
      })
      .eq("id", membershipId);
  } catch {
    /* columnas 021 opcionales */
  }
}
