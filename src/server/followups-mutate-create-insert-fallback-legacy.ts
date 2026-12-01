import { createAdminSupabase } from "@/lib/supabase/admin";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import { missingTable } from "@/server/followups-core";

export async function insertFollowupLegacyWithoutStage(base: {
  tenant_id: string;
  phone: string;
  customer_name: string;
  order_number: string;
  note: string;
  stage: FollowupStageId;
  status: string;
  created_by: string;
}): Promise<{ error: string | null; id: string | null }> {
  const supabase = createAdminSupabase();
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

export function followupTableMissingMessage(message: string) {
  return missingTable(message)
    ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
    : message;
}
