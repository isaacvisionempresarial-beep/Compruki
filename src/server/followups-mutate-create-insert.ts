import { createAdminSupabase } from "@/lib/supabase/admin";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import {
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
  syncInboxStageByPhone,
  type FollowupPriority,
} from "@/server/followups-core";

export async function insertFollowupWithFallback(input: {
  tenantId: string;
  phone: string;
  customerName: string;
  orderNumber: string;
  note: string;
  stage: FollowupStageId;
  createdBy: string;
  assignedTo: string;
  dueAt: string | null;
  priority: FollowupPriority;
}): Promise<{ error: string | null; id: string | null; syncWarning?: string | null }> {
  const supabase = createAdminSupabase();
  const base = {
    tenant_id: input.tenantId,
    phone: input.phone,
    customer_name: input.customerName,
    order_number: input.orderNumber,
    note: input.note,
    stage: input.stage,
    status: "open",
    created_by: input.createdBy,
  };
  const withPro = {
    ...base,
    assigned_to: input.assignedTo,
    due_at: input.dueAt,
    priority: input.priority,
  };

  const proInsert = await supabase.from("followup_tasks").insert(withPro).select("id").single();
  if (!proInsert.error) {
    const sync = await syncInboxStageByPhone(input.tenantId, input.phone, input.stage);
    return {
      error: null,
      id: proInsert.data?.id ? String(proInsert.data.id) : null,
      syncWarning: sync.error ? "Seguimiento creado; no se pudo espejar la etapa al Inbox." : null,
    };
  }

  if (missingCrmProColumn(proInsert.error.message)) {
    const stageInsert = await supabase.from("followup_tasks").insert(base).select("id").single();
    if (!stageInsert.error) {
      const sync = await syncInboxStageByPhone(input.tenantId, input.phone, input.stage);
      return {
        error: null,
        id: stageInsert.data?.id ? String(stageInsert.data.id) : null,
        syncWarning: sync.error ? "Seguimiento creado; no se pudo espejar la etapa al Inbox." : null,
      };
    }
    if (missingStageColumn(stageInsert.error.message)) {
      const { stage: _stage, ...legacyPayload } = base;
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

  return {
    error: missingTable(proInsert.error.message)
      ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
      : /stage/i.test(proInsert.error.message)
        ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql (o 021/022)."
        : proInsert.error.message,
    id: null,
  };
}