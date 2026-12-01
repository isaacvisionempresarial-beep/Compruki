import { createAdminSupabase } from "@/lib/supabase/admin";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import {
  missingStageColumn,
  missingTable,
  syncInboxStageByPhone,
} from "@/server/followups-core";

export async function insertFollowupWithoutProColumns(input: {
  tenantId: string;
  phone: string;
  base: {
    tenant_id: string;
    phone: string;
    customer_name: string;
    order_number: string;
    note: string;
    stage: FollowupStageId;
    status: string;
    created_by: string;
  };
}): Promise<{ error: string | null; id: string | null; syncWarning?: string | null }> {
  const supabase = createAdminSupabase();
  const stageInsert = await supabase.from("followup_tasks").insert(input.base).select("id").single();
  if (!stageInsert.error) {
    const sync = await syncInboxStageByPhone(input.tenantId, input.phone, input.base.stage);
    return {
      error: null,
      id: stageInsert.data?.id ? String(stageInsert.data.id) : null,
      syncWarning: sync.error ? "Seguimiento creado; no se pudo espejar la etapa al Inbox." : null,
    };
  }
  if (missingStageColumn(stageInsert.error.message)) {
    const { stage: _stage, ...legacyPayload } = input.base;
    const legacy = await supabase.from("followup_tasks").insert(legacyPayload).select("id").single();
    if (legacy.error) {
      return {
        error: missingTable(legacy.error.message)
          ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
          : legacy.error.message,
        id: null,
      };
    }
    return { error: null, id: legacy.data?.id ? String(legacy.data.id) : null };
  }
  return {
    error: missingTable(stageInsert.error.message)
      ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
      : stageInsert.error.message,
    id: null,
  };
}
