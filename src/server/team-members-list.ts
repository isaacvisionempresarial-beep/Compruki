import { createAdminSupabase } from "@/lib/supabase/admin";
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