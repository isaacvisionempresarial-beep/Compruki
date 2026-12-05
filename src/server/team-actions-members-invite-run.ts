import { revalidatePath } from "next/cache";
import { siteUrl } from "@/lib/site-url";
import { inviteTeamMember } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export async function runInviteTeamMember(access: { tenantId: string }, formData: FormData): Promise<TeamActionState> {
  const reply = async (error: string | null, ok: string | null): Promise<TeamActionState> => ({
    error,
    ok,
    ...(await teamActionsSnapshot(access.tenantId)),
  });
  try {
    const email = String(formData.get("email") || "");
    const roleId = String(formData.get("roleId") || "");
    const password = String(formData.get("password") || "");
    if (!roleId) return await reply("Elige un rol.", null);
    const result = await inviteTeamMember(access.tenantId, { email, roleId, password });
    revalidatePath("/panel/usuarios");
    return await reply(
      null,
      `Acceso listo para ${result.email}. Contraseña: ${result.password}. Entra en ${siteUrl("/ingresar")} (solo equipo invitado).`,
    );
  } catch (error) {
    return reply(error instanceof Error ? error.message : "No se pudo invitar.", null);
  }
}