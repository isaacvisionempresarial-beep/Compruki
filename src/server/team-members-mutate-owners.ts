import { createAdminSupabase } from "@/lib/supabase/admin";

async function findOwnerRoleId(tenantId: string) {
  const { data } = await createAdminSupabase()
    .from("panel_roles")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("key", "owner")
    .maybeSingle();
  return data?.id ?? null;
}
export async function countOwners(tenantId: string) {
  const admin = createAdminSupabase();
  const ownerRoleId = await findOwnerRoleId(tenantId);
  if (ownerRoleId) {
    const { count } = await admin
      .from("memberships")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenantId)
      .eq("role_id", ownerRoleId);
    if (typeof count === "number") return count;
  }
  const { count } = await admin
    .from("memberships")
    .select("id", { count: "exact", head: true })
    .eq("tenant_id", tenantId)
    .eq("role", "owner");
  return count ?? 0;
}

export async function isLastOwnerMembership(tenantId: string, membershipId: string) {
  const admin = createAdminSupabase();
  const { data: membership } = await admin
    .from("memberships")
    .select("id, role, role_id")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (!membership) return false;

  const ownerRoleId = await findOwnerRoleId(tenantId);
  const isOwner =
    membership.role === "owner" ||
    (ownerRoleId && String(membership.role_id) === String(ownerRoleId));
  if (!isOwner) return false;
  return (await countOwners(tenantId)) <= 1;
}