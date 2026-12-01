"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { inviteTeamMember } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export { updateMemberRoleAction } from "@/server/team-actions-members-role";

export async function inviteTeamMemberAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para invitar usuarios.", ok: null, members: [], roles: [] };

  try {
    const email = String(formData.get("email") || "");
    const roleId = String(formData.get("roleId") || "");
    if (!roleId) {
      const data = await teamActionsSnapshot(access.tenantId);
      return { error: "Elige un rol.", ok: null, ...data };
    }
    const result = await inviteTeamMember(access.tenantId, { email, roleId });
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: null,
      ok: result.invited
        ? `Invitación enviada a ${email.trim().toLowerCase()}.`
        : `Acceso agregado para ${email.trim().toLowerCase()} (ya tenía cuenta).`,
      ...data,
    };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo invitar.",
      ok: null,
      ...data,
    };
  }
}
