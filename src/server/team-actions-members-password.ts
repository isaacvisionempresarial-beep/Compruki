"use server";
import { revalidatePath } from "next/cache";
import { siteUrl } from "@/lib/site-url";
import { assertPermission } from "@/server/panel-auth";
import { setTeamMemberPassword } from "@/server/team-members-password-set";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export async function setMemberPasswordAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para definir contraseñas.", ok: null, members: [], roles: [] };
  try {
    const membershipId = String(formData.get("membershipId") || "");
    const password = String(formData.get("password") || "");
    const result = await setTeamMemberPassword(access.tenantId, membershipId, password);
    revalidatePath("/panel/usuarios");
    return {
      error: null,
      ok: `Clave lista para ${result.email}: ${result.password}. Entra en ${siteUrl("/ingresar")}.`,
      ...(await teamActionsSnapshot(access.tenantId)),
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar la contraseña.",
      ok: null,
      ...(await teamActionsSnapshot(access.tenantId)),
    };
  }
}