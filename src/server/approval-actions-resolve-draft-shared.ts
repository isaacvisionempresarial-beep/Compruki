export function clipDraftField(value: FormDataEntryValue | null, fallback: unknown, max: number) {
  const raw = typeof value === "string" ? value : fallback == null ? "" : String(fallback);
  return raw.trim().slice(0, max);
}

export function draftReviewSchemaHint(message: string): string | null {
  if (message.includes("review_status") || message.includes("schema cache")) {
    return "Falta review_status. Ejecuta supabase/migrations/007_content_draft_review.sql.";
  }
  return null;
}