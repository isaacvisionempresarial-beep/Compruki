"use server";

import { assertPermission } from "@/server/panel-auth";
import type { TeamMember, TeamRole } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";

export async function loadTeamPanelData(): Promise<{
  members: TeamMember[];
  roles: TeamRole[];
  canManage: boolean;
}> {
  const access = await assertPermission("users_manage");
  if (!access) {
    return { members: [], roles: [], canManage: false };
  }
  const data = await teamActionsSnapshot(access.tenantId);
  return { ...data, canManage: true };
}