import { createAdminSupabase } from "@/lib/supabase/admin";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import {
  missingStageColumn,
  syncInboxStageByPhone,
} from "@/server/followups-core";
import {
  followupTableMissingMessage,
  insertFollowupLegacyWithoutStage,
} from "@/server/followups-mutate-create-insert-fallback-legacy";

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
    return insertFollowupLegacyWithoutStage(input.base);
  }
  return {
    error: followupTableMissingMessage(stageInsert.error.message),
    id: null,
  };
}
