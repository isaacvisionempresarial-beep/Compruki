import { createAdminSupabase } from "@/lib/supabase/admin";
import type {
  ContentDraftInsertResult,
  ContentDraftInsertRow,
} from "@/server/agent-content-store-save-insert-types";
import { contentDraftSaveError } from "@/server/agent-content-store-save-insert-error";

export { contentDraftSaveError } from "@/server/agent-content-store-save-insert-error";

export async function insertContentDraftRow(
  supabase: ReturnType<typeof createAdminSupabase>,
  row: ContentDraftInsertRow,
): Promise<ContentDraftInsertResult> {
  const authorName = row.author_name?.trim().slice(0, 120) || null;
  const baseRow = { ...row, ...(authorName ? { author_name: authorName } : {}) };
  let storedAuthor = authorName;
  let { data, error } = await supabase
    .from("content_drafts")
    .insert(baseRow)
    .select("id, product_sku, channel, title, body, cta, source, review_status, created_at")
    .single();
  if (error && authorName && error.message.includes("author_name")) {
    storedAuthor = null;
    const { author_name: _drop, ...withoutAuthor } = baseRow;
    ({ data, error } = await supabase
      .from("content_drafts")
      .insert(withoutAuthor)
      .select("id, product_sku, channel, title, body, cta, source, review_status, created_at")
      .single());
  }
  if (error || !data) {
    const message = error?.message ?? "No se pudo guardar el borrador.";
    return { data: null, error: contentDraftSaveError(message), storedAuthor };
  }
  return { data: data as Record<string, unknown>, error: null, storedAuthor };
}
