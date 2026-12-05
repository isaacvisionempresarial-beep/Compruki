import { revalidatePath } from "next/cache";
import { inviteTeamMember } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";
import { siteUrl } from "@/lib/site-url";

export async function runInviteTeamMember(access: { tenantId: string }, formData: FormData): Promise<TeamActionState> {
  const reply = async (error: string | null, ok: string | null): Promise<TeamActionState> => ({ error, ok, ...(await teamActionsSnapshot(access.tenantId)) });
  try {
    const [email, roleId] = [String(formData.get("email") || ""), String(formData.get("roleId") || "")];
    if (!roleId) return await reply("Elige un rol.", null);
    const result = await inviteTeamMember(access.tenantId, { email, roleId });
    revalidatePath("/panel/usuarios");
    const addr = email.trim().toLowerCase();
    if (result.invited) return await reply(null, `Invitación enviada a ${addr}.`);
    if (result.emailed) return await reply(null, `Acceso agregado para ${addr}. Le enviamos un enlace para entrar al panel.`);
    return await reply(null, `Acceso agregado para ${addr} (ya tenía cuenta). Pídele que entre en ${siteUrl("/ingresar")}.`);
  } catch (error) {
    return reply(error instanceof Error ? error.message : "No se pudo invitar.", null);
  }
}