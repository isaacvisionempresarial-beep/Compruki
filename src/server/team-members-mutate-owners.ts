import { createAdminSupabase } from "@/lib/supabase/admin";

export async function countOwners(tenantId: string) {
  const admin = createAdminSupabase();
  const { data: ownerRole } = await admin
    .from("panel_roles")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("key", "owner")
    .maybeSingle();
  if (ownerRole?.id) {
    const { count } = await admin
      .from("memberships")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenantId)
      .eq("role_id", ownerRole.id);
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

  const { data: ownerRole } = await admin
    .from("panel_roles")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("key", "owner")
    .maybeSingle();

  const isOwner =
    membership.role === "owner" ||
    (ownerRole?.id && String(membership.role_id) === String(ownerRole.id));
  if (!isOwner) return false;
  return (await countOwners(tenantId)) <= 1;
}