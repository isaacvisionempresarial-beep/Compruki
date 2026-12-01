import { missingStageColumn, missingTable } from "@/server/followups-core";

export function followupStageDbError(message: string) {
  if (missingStageColumn(message)) {
    return "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql.";
  }
  if (missingTable(message)) {
    return "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql.";
  }
  return message;
}
