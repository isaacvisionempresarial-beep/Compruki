import { createAdminSupabase } from "@/lib/supabase/admin";
import { countOwners, isLastOwnerMembership } from "@/server/team-members-mutate-owners";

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