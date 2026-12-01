import { missingTable } from "@/server/followups-core";

export function followupInsertErrorMessage(message: string) {
  return missingTable(message)
    ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
    : /stage/i.test(message)
      ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql (o 021/022)."
      : message;
}
