import { createAdminSupabase } from "@/lib/supabase/admin";
import { countOwners, findOwnerRoleId } from "@/server/team-members-mutate-owners-count";

export { countOwners };

export async function isLastOwnerMembership(tenantId: string, membershipId: string) {
  const { data: membership } = await createAdminSupabase().from("memberships").select("id, role, role_id").eq("tenant_id", tenantId).eq("id", membershipId).maybeSingle();
  if (!membership) return false;
  const ownerRoleId = await findOwnerRoleId(tenantId);
  const isOwner = membership.role === "owner" || (ownerRoleId && String(membership.role_id) === String(ownerRoleId));
  return Boolean(isOwner) && (await countOwners(tenantId)) <= 1;
}
