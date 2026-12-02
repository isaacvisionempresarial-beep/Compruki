import type { FollowupStageId } from "@/lib/crm-pipeline";
import { phoneCandidates, type SyncResult } from "@/server/followups-core-inbox-sync-phones";
import { mirrorStageForPhones } from "@/server/followups-core-inbox-sync-stage-mirror";
export async function syncInboxStageByPhone(tenantId: string, phoneRaw: string, stage: FollowupStageId, previousFollowupStage: FollowupStageId = "nuevo"): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(phoneRaw);
    if (phones.length === 0) return { error: null };
    return await mirrorStageForPhones(tenantId, phones, stage, previousFollowupStage);
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo espejar la etapa al Inbox." }; }
}
