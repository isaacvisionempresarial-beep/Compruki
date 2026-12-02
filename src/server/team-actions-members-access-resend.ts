import { revalidatePath } from "next/cache";
import { resendTeamInvite } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export async function resendInviteState(tenantId: string, membershipId: string): Promise<TeamActionState> {
  try {
    const result = await resendTeamInvite(tenantId, membershipId);
    revalidatePath("/panel/usuarios");
    return { error: null, ok: `Invitación reenviada a ${result.email}. Si no llega, revisa SMTP en Supabase Auth.`, ...(await teamActionsSnapshot(tenantId)) };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo reenviar.", ok: null, ...(await teamActionsSnapshot(tenantId)) }; }
}
