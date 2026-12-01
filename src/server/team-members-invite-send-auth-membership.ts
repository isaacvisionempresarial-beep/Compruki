import { createAdminSupabase } from "@/lib/supabase/admin";

export async function insertTeamMembership(input: {
  tenantId: string;
  userId: string;
  roleId: string;
  mirrorRole: string;
  inviteStatus: string;
  email: string;
}): Promise<{ id: string }> {
  const admin = createAdminSupabase();
  const basePayload = {
    tenant_id: input.tenantId,
    user_id: input.userId,
    role: input.mirrorRole,
    role_id: input.roleId,
  };
  const withInvite = await admin
    .from("memberships")
    .insert({
      ...basePayload,
      invite_status: input.inviteStatus,
      invited_email: input.email,
      invited_at: new Date().toISOString(),
    })
    .select("id")
    .maybeSingle();
  if (withInvite.error && /invite_status|invited_email|schema cache|column/i.test(withInvite.error.message)) {
    const legacy = await admin.from("memberships").insert(basePayload).select("id").maybeSingle();
    if (legacy.error || !legacy.data) {
      throw new Error(legacy.error?.message || "No se pudo crear la membresía.");
    }
    return { id: String(legacy.data.id) };
  }
  if (withInvite.error || !withInvite.data) {
    throw new Error(withInvite.error?.message || "No se pudo crear la membresía.");
  }
  return { id: String(withInvite.data.id) };
}
