"use server";
import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { removeMember } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";
export async function removeMemberAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage"); if (!access) return { error: "No tienes permiso para quitar usuarios.", ok: null, members: [], roles: [] };
  try { await removeMember(access.tenantId, String(formData.get("membershipId") || ""), access.user.id); revalidatePath("/panel/usuarios");
    return { error: null, ok: "Acceso eliminado.", ...(await teamActionsSnapshot(access.tenantId)) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo quitar el acceso.", ok: null, ...(await teamActionsSnapshot(access.tenantId)) };
  }
}
