import { normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { syncInboxStageByPhone } from "@/server/followups-core";
import { followupStageDbError } from "@/server/followups-mutate-stage-run-helpers";

export async function runMoveFollowupStage(input: { id: string; stage: FollowupStageId }): Promise<{ error: string | null; syncWarning?: string | null }> {
  const tenantId = await getPilotTenantId(), supabase = createAdminSupabase();
  const existing = await supabase.from("followup_tasks").select("phone, stage")
    .eq("tenant_id", tenantId).eq("id", input.id).eq("status", "open").maybeSingle();
  if (existing.error) return { error: followupStageDbError(existing.error.message) };
  if (!existing.data) return { error: "Seguimiento no encontrado o ya cerrado." };
  const previousStage = normalizeFollowupStage(String(existing.data.stage ?? "nuevo"));
  const { error } = await supabase.from("followup_tasks").update({ stage: input.stage })
    .eq("tenant_id", tenantId).eq("id", input.id).eq("status", "open");
  if (error) return { error: followupStageDbError(error.message) };
  const sync = existing.data.phone ? await syncInboxStageByPhone(tenantId, String(existing.data.phone), input.stage, previousStage) : null;
  return { error: null, syncWarning: sync?.error ? "Etapa CRM guardada; no se pudo espejar al Inbox." : null };
}
