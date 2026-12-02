import { normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { followupStageDbError } from "@/server/followups-mutate-stage-run-helpers";

/** Mueve la etapa de un seguimiento abierto; devuelve celular y etapa previa, o el error. */
export async function updateFollowupStageRow(tenantId: string, input: { id: string; stage: FollowupStageId }): Promise<{ error: string } | { phone: string; previousStage: FollowupStageId }> {
  const supabase = createAdminSupabase();
  const existing = await supabase.from("followup_tasks").select("phone, stage").eq("tenant_id", tenantId).eq("id", input.id).eq("status", "open").maybeSingle();
  if (existing.error) return { error: followupStageDbError(existing.error.message) };
  if (!existing.data) return { error: "Seguimiento no encontrado o ya cerrado." };
  const previousStage = normalizeFollowupStage(String(existing.data.stage ?? "nuevo"));
  const { error } = await supabase.from("followup_tasks").update({ stage: input.stage }).eq("tenant_id", tenantId).eq("id", input.id).eq("status", "open");
  if (error) return { error: followupStageDbError(error.message) };
  return { phone: existing.data.phone ? String(existing.data.phone) : "", previousStage };
}
