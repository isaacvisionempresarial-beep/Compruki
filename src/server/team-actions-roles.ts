"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { createTeamRole, parsePermissionsForm, updateTeamRole } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export async function createRoleAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para crear roles.", ok: null, members: [], roles: [] };

  try {
    await createTeamRole(access.tenantId, {
      label: String(formData.get("label") || ""),
      description: String(formData.get("description") || ""),
      permissions: parsePermissionsForm(formData),
    });
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return { error: null, ok: "Rol creado.", ...data };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo crear el rol.",
      ok: null,
      ...data,
    };
  }
}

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