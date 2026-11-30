import { createAdminSupabase } from "@/lib/supabase/admin";

export async function updateMemberRole(tenantId: string, membershipId: string, roleId: string) {
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin
    .from("memberships")
    .select("id, role, role_id, user_id")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");

  const { data: role, error: roleError } = await admin
    .from("panel_roles")
    .select("id, key, active")
    .eq("tenant_id", tenantId)
    .eq("id", roleId)
    .maybeSingle();
  if (roleError || !role || role.active === false) throw new Error("Rol no válido o inactivo.");

  if (membership.role === "owner" || (await isLastOwnerMembership(tenantId, String(membership.id)))) {
    if (role.key !== "owner") {
      const owners = await countOwners(tenantId);
      if (owners <= 1) throw new Error("Debe quedar al menos un propietario.");
    }
  }

  const mirrorRole = role.key === "owner" ? "owner" : "operator";
  const { error: updateError } = await admin
    .from("memberships")
    .update({ role: mirrorRole, role_id: role.id })
    .eq("tenant_id", tenantId)
    .eq("id", membershipId);
  if (updateError) throw new Error(updateError.message);
}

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

async function countOwners(tenantId: string) {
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

async function isLastOwnerMembership(tenantId: string, membershipId: string) {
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