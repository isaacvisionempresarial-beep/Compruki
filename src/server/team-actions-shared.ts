import { listTeamMembers, listTeamRoles } from "@/server/team";
import type { TeamActionState } from "@/server/team-actions-types";

export async function teamActionsSnapshot(tenantId: string): Promise<Pick<TeamActionState, "members" | "roles">> {
  const [members, roles] = await Promise.all([listTeamMembers(tenantId), listTeamRoles(tenantId)]);
  return { members, roles };
}