import { getPilotTenantId } from "@/server/tenant";
import { applyFollowupMetaPatch } from "@/server/followups-mutate-meta-apply";
import { loadFollowupAssigneeContext } from "@/server/followups-mutate-meta-sync";
import type { FollowupMetaUpdateInput } from "@/server/followups-mutate-meta-types";

export async function runFollowupMetaUpdate(input: FollowupMetaUpdateInput): Promise<{ error: string | null; syncWarning?: string | null }> {
  try {
    const tenantId = await getPilotTenantId(), ctx = input.assignedTo !== undefined ? await loadFollowupAssigneeContext(tenantId, input.id) : null;
    if (ctx?.error) return { error: ctx.error };
    return await applyFollowupMetaPatch(tenantId, input, ctx);
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento." }; }
}
