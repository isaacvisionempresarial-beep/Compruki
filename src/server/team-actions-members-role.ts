"use server";
import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { updateMemberRole } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";
export async function updateMemberRoleAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para cambiar roles.", ok: null, members: [], roles: [] };
  try {
    await updateMemberRole(access.tenantId, String(formData.get("membershipId") || ""), String(formData.get("roleId") || ""));
    revalidatePath("/panel/usuarios"); return { error: null, ok: "Rol actualizado.", ...(await teamActionsSnapshot(access.tenantId)) };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo actualizar el rol.", ok: null, ...(await teamActionsSnapshot(access.tenantId)) }; }
}
