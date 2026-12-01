import { createAdminSupabase } from "@/lib/supabase/admin";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import {
  syncInboxStageByPhone,
  type FollowupPriority,
} from "@/server/followups-core";

export async function insertFollowupWithProColumns(input: {
  tenantId: string;
  phone: string;
  stage: FollowupStageId;
  base: Record<string, unknown>;
  assignedTo: string;
  dueAt: string | null;
  priority: FollowupPriority;
}) {
  const supabase = createAdminSupabase();
  const withPro = {
    ...input.base,
    assigned_to: input.assignedTo,
    due_at: input.dueAt,
    priority: input.priority,
  };
  const proInsert = await supabase.from("followup_tasks").insert(withPro).select("id").single();
  if (proInsert.error) return { error: proInsert.error };
  const sync = await syncInboxStageByPhone(input.tenantId, input.phone, input.stage);
  return {
    error: null as null,
    id: proInsert.data?.id ? String(proInsert.data.id) : null,
    syncWarning: sync.error ? "Seguimiento creado; no se pudo espejar la etapa al Inbox." : null,
  };
}
