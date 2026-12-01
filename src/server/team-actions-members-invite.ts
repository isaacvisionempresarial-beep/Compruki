"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { inviteTeamMember } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export { updateMemberRoleAction } from "@/server/team-actions-members-role";

export async function inviteTeamMemberAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para invitar usuarios.", ok: null, members: [], roles: [] };
  const reply = async (error: string | null, ok: string | null): Promise<TeamActionState> => ({
    error,
    ok,
    ...(await teamActionsSnapshot(access.tenantId)),
  });

  try {
    const email = String(formData.get("email") || "");
    const roleId = String(formData.get("roleId") || "");
    if (!roleId) return await reply("Elige un rol.", null);
    const result = await inviteTeamMember(access.tenantId, { email, roleId });
    revalidatePath("/panel/usuarios");
    const addr = email.trim().toLowerCase();
    return await reply(
      null,
      result.invited ? `Invitación enviada a ${addr}.` : `Acceso agregado para ${addr} (ya tenía cuenta).`,
    );
  } catch (error) {
    return reply(error instanceof Error ? error.message : "No se pudo invitar.", null);
  }
}
