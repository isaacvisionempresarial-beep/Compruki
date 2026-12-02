import type { FollowupStageId } from "@/lib/crm-pipeline";
import { getPilotTenantId } from "@/server/tenant";
import { syncInboxStageByPhone } from "@/server/followups-core";
import { updateFollowupStageRow } from "@/server/followups-mutate-stage-run-update";

export async function runMoveFollowupStage(input: { id: string; stage: FollowupStageId }): Promise<{ error: string | null; syncWarning?: string | null }> {
  const tenantId = await getPilotTenantId(), moved = await updateFollowupStageRow(tenantId, input);
  if ("error" in moved) return { error: moved.error };
  const sync = moved.phone ? await syncInboxStageByPhone(tenantId, moved.phone, input.stage, moved.previousStage) : null;
  return { error: null, syncWarning: sync?.error ? "Etapa CRM guardada; no se pudo espejar al Inbox." : null };
}
