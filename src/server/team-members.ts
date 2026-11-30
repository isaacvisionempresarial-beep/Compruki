import { createAdminSupabase } from "@/lib/supabase/admin";
import { siteUrl } from "@/lib/site-url";
import { panelActorName } from "@/server/panel-auth";
import { listTeamRoles } from "@/server/team-roles";
import type { TeamMember } from "@/server/team-types";

export async function listTeamMembers(tenantId: string): Promise<TeamMember[]> {
  const admin = createAdminSupabase();
  const { data, error } = await admin
    .from("memberships")
    .select("id, user_id, role, role_id, created_at, invite_status, invited_email, invited_at")
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: true });
  if (error) {
    // Sin columnas 021: select legacy
    const legacy = await admin
      .from("memberships")
      .select("id, user_id, role, role_id, created_at")
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: true });
    if (legacy.error) throw new Error(legacy.error.message);
    return mapMembers(tenantId, legacy.data ?? [], true);
  }

  return mapMembers(tenantId, data ?? [], false);
}

async function mapMembers(
  tenantId: string,
  rows: Array<Record<string, unknown>>,
  legacy: boolean,
): Promise<TeamMember[]> {
  const admin = createAdminSupabase();
  const roles = await listTeamRoles(tenantId);
  const roleById = new Map(roles.map((role) => [role.id, role]));
  const roleByKey = new Map(roles.map((role) => [role.key, role]));

  const members: TeamMember[] = [];
  for (const row of rows) {
    const userId = String(row.user_id);
    const { data: userData } = await admin.auth.admin.getUserById(userId);
    const user = userData.user;
    const role =
      (row.role_id ? roleById.get(String(row.role_id)) : null) ||
      roleByKey.get(row.role === "owner" ? "owner" : "operator") ||
      null;
    const emailConfirmed = Boolean(user?.email_confirmed_at || user?.last_sign_in_at);
    const storedStatus = String(row.invite_status || "active");
    let inviteStatus: "pending" | "active" =
      !legacy && storedStatus === "pending" && !emailConfirmed ? "pending" : "active";
    if (!legacy && storedStatus === "pending" && emailConfirmed) {
      inviteStatus = "active";
      try {
        await admin.from("memberships").update({ invite_status: "active" }).eq("id", String(row.id));
      } catch {
        /* ignore */
      }
    }
    members.push({
      membershipId: String(row.id),
      userId,
      email: user?.email || String(row.invited_email || ""),
      name: user ? panelActorName(user) : String(row.invited_email || "Invitado"),
      roleId: role?.id ?? (row.role_id ? String(row.role_id) : null),
      roleKey: role?.key ?? (row.role === "owner" ? "owner" : "operator"),
      roleLabel: role?.label ?? (row.role === "owner" ? "Propietario" : "Operador"),
      inviteStatus,
      invitedAt: row.invited_at ? String(row.invited_at) : null,
      createdAt: String(row.created_at),
    });
  }
  return members;
}

async function findAuthUserIdByEmail(email: string): Promise<string | null> {
  const admin = createAdminSupabase();
  const normalized = email.trim().toLowerCase();
  // listUsers is paginated; for MVP search first pages.
  for (let page = 1; page <= 5; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw new Error(error.message);
    const found = data.users.find((user) => user.email?.toLowerCase() === normalized);
    if (found) return found.id;
    if (data.users.length < 200) break;
  }
  return null;
}

export async function inviteTeamMember(
  tenantId: string,
  input: { email: string; roleId: string },
): Promise<{ invited: boolean; membershipId: string; userId: string }> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) throw new Error("Correo inválido.");

  const admin = createAdminSupabase();
  const { data: role, error: roleError } = await admin
    .from("panel_roles")
    .select("id, key, active")
    .eq("tenant_id", tenantId)
    .eq("id", input.roleId)
    .maybeSingle();
  if (roleError || !role || role.active === false) throw new Error("Rol no válido o inactivo.");

  let userId = await findAuthUserIdByEmail(email);
  let invited = false;

  if (userId) {
    const { data: existing } = await admin
      .from("memberships")
      .select("id")
      .eq("tenant_id", tenantId)
      .eq("user_id", userId)
      .maybeSingle();
    if (existing?.id) throw new Error("Ese correo ya tiene acceso al panel.");
  } else {
    const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
      redirectTo: siteUrl("/auth/callback?next=/panel"),
    });
    if (error || !data.user) throw new Error(error?.message || "No se pudo enviar la invitación.");
    userId = data.user.id;
    invited = true;
  }

  const mirrorRole = role.key === "owner" ? "owner" : "operator";
  const inviteStatus = invited ? "pending" : "active";
  const basePayload = {
    tenant_id: tenantId,
    user_id: userId,
    role: mirrorRole,
    role_id: role.id,
  };
  let membership: { id: string } | null = null;
  let membershipError: { message: string } | null = null;
  {
    const withInvite = await admin
      .from("memberships")
      .insert({
        ...basePayload,
        invite_status: inviteStatus,
        invited_email: email,
        invited_at: new Date().toISOString(),
      })
      .select("id")
      .maybeSingle();
    if (withInvite.error && /invite_status|invited_email|schema cache|column/i.test(withInvite.error.message)) {
      const legacy = await admin.from("memberships").insert(basePayload).select("id").maybeSingle();
      membership = legacy.data;
      membershipError = legacy.error;
    } else {
      membership = withInvite.data;
      membershipError = withInvite.error;
    }
  }
  if (membershipError || !membership) {
    throw new Error(membershipError?.message || "No se pudo crear la membresía.");
  }

  return { invited, membershipId: String(membership.id), userId };
}

export async function resendTeamInvite(tenantId: string, membershipId: string) {
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin
    .from("memberships")
    .select("id, user_id, invited_email")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");

  const { data: userData } = await admin.auth.admin.getUserById(String(membership.user_id));
  const email = (userData.user?.email || String(membership.invited_email || "")).trim().toLowerCase();
  if (!email.includes("@")) throw new Error("No hay correo para reenviar la invitación.");

  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
    redirectTo: siteUrl("/auth/callback?next=/panel"),
  });
  if (inviteError) {
    // Usuario ya confirmado: generar enlace de recuperación como alternativa.
    const { error: linkError } = await admin.auth.admin.generateLink({
      type: "magiclink",
      email,
      options: { redirectTo: siteUrl("/auth/callback?next=/panel") },
    });
    if (linkError) {
      throw new Error(
        inviteError.message.includes("already") || inviteError.message.includes("registered")
          ? `La cuenta ya existe. Pídele que entre en ${siteUrl("/ingresar")}. (${linkError.message})`
          : inviteError.message,
      );
    }
  }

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

  return { email };
}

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


