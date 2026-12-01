export function contentDraftSaveError(message: string): string {
  if (message.includes("schema cache") || message.includes("does not exist")) {
    return "Falta la tabla content_drafts. Ejecuta supabase/migrations/005_content_drafts.sql.";
  }
  if (message.includes("review_status")) {
    return "Falta review_status. Ejecuta supabase/migrations/007_content_draft_review.sql.";
  }
  return `No se pudo guardar: ${message}`;
}
