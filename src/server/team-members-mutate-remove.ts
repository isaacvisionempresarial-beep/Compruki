import { createAdminSupabase } from "@/lib/supabase/admin";
import { isLastOwnerMembership } from "@/server/team-members-mutate-owners";

export async function removeMember(tenantId: string, membershipId: string, actorUserId: string) {
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin
    .from("memberships")
    .select("id, role, role_id, user_id")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");
  if (String(membership.user_id) === actorUserId) {
    throw new Error("No puedes quitarte a ti mismo.");
  }
  if (await isLastOwnerMembership(tenantId, String(membership.id))) {
    throw new Error("No puedes quitar al último propietario.");
  }
  const { error: deleteError } = await admin
    .from("memberships")
    .delete()
    .eq("tenant_id", tenantId)
    .eq("id", membershipId);
  if (deleteError) throw new Error(deleteError.message);
}
