"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { resendTeamInvite } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export { removeMemberAction } from "@/server/team-actions-members-access-remove";

export async function resendInviteAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para reenviar invitaciones.", ok: null, members: [], roles: [] };

  try {
    const result = await resendTeamInvite(access.tenantId, String(formData.get("membershipId") || ""));
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: null,
      ok: `Invitación reenviada a ${result.email}. Si no llega, revisa SMTP en Supabase Auth.`,
      ...data,
    };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo reenviar.",
      ok: null,
      ...data,
    };
  }
}
