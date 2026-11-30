import { isFollowupStageId, normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  missingStageColumn,
  missingTable,
  syncInboxStageByPhone,
} from "@/server/followups-core";

export async function moveFollowupStage(input: {
  id: string;
  stage: FollowupStageId;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };
  if (!isFollowupStageId(input.stage)) return { error: "Etapa no válida." };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const existing = await supabase
      .from("followup_tasks")
      .select("phone, stage")
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open")
      .maybeSingle();
    if (existing.error) {
      return {
        error: missingStageColumn(existing.error.message)
          ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql."
          : missingTable(existing.error.message)
            ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
            : existing.error.message,
      };
    }
    if (!existing.data) return { error: "Seguimiento no encontrado o ya cerrado." };
    const previousStage = normalizeFollowupStage(String(existing.data.stage ?? "nuevo"));
    const { error } = await supabase
      .from("followup_tasks")
      .update({ stage: input.stage })
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open");

    if (error) {
      return {
        error: missingStageColumn(error.message)
          ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql."
          : missingTable(error.message)
            ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
            : error.message,
      };
    }
    let syncWarning: string | null = null;
    if (existing.data.phone) {
      const sync = await syncInboxStageByPhone(
        tenantId,
        String(existing.data.phone),
        input.stage,
        previousStage,
      );
      if (sync.error) {
        syncWarning = "Etapa CRM guardada; no se pudo espejar al Inbox.";
      }
    }
    return { error: null, syncWarning };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo mover el seguimiento.",
    };
  }
}
