import type { User } from "@supabase/supabase-js";
import { panelActorName } from "@/server/panel-auth";
import type { TeamMember, TeamRole } from "@/server/team-types";

export function buildTeamMember(
  row: Record<string, unknown>, user: User | null | undefined, role: TeamRole | null,
  inviteStatus: TeamMember["inviteStatus"],
): TeamMember {
  return {
    membershipId: String(row.id), userId: String(row.user_id),
    email: user?.email || String(row.invited_email || ""),
    name: user ? panelActorName(user) : String(row.invited_email || "Invitado"),
    roleId: role?.id ?? (row.role_id ? String(row.role_id) : null),
    roleKey: role?.key ?? (row.role === "owner" ? "owner" : "operator"),
    roleLabel: role?.label ?? (row.role === "owner" ? "Propietario" : "Operador"),
    inviteStatus, invitedAt: row.invited_at ? String(row.invited_at) : null, createdAt: String(row.created_at),
  };
}
