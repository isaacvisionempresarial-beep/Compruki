"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { updateTeamRole } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import { readRoleUpdateArgs } from "@/server/team-actions-roles-update-input";
import type { TeamActionState } from "@/server/team-actions-types";

export async function updateRoleAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para editar roles.", ok: null, members: [], roles: [] };

  try {
    await updateTeamRole(access.tenantId, ...readRoleUpdateArgs(formData));
    revalidatePath("/panel/usuarios");
    return { error: null, ok: "Rol guardado.", ...(await teamActionsSnapshot(access.tenantId)) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar el rol.", ok: null, ...(await teamActionsSnapshot(access.tenantId)) };
  }
}
