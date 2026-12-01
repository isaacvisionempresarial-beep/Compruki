import { missingCrmProColumn, missingTable } from "@/server/followups-core";

export function followupMetaDbError(message: string): string {
  if (missingCrmProColumn(message)) {
    return "Falta la migración 022_crm_pipeline_pro.sql (asignación / vencimiento).";
  }
  if (missingTable(message)) {
    return "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql.";
  }
  return message;
}