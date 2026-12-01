"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { parsePermissionsForm, updateTeamRole } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export async function updateRoleAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para editar roles.", ok: null, members: [], roles: [] };

  try {
    const roleId = String(formData.get("roleId") || "");
    const activeRaw = String(formData.get("active") || "");
    await updateTeamRole(access.tenantId, roleId, {
      label: String(formData.get("label") || undefined) || undefined,
      description: String(formData.get("description") || ""),
      permissions: parsePermissionsForm(formData),
      ...(activeRaw === "true" || activeRaw === "false" ? { active: activeRaw === "true" } : {}),
    });
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return { error: null, ok: "Rol guardado.", ...data };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar el rol.",
      ok: null,
      ...data,
    };
  }
}
