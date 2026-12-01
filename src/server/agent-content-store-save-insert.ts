import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  type ContentChannel,
  type ContentDraftSource,
} from "@/server/agent-content-types";

export function contentDraftSaveError(message: string): string {
  if (message.includes("schema cache") || message.includes("does not exist")) {
    return "Falta la tabla content_drafts. Ejecuta supabase/migrations/005_content_drafts.sql.";
  }
  if (message.includes("review_status")) {
    return "Falta review_status. Ejecuta supabase/migrations/007_content_draft_review.sql.";
  }
  return `No se pudo guardar: ${message}`;
}

export async function insertContentDraftRow(
  supabase: ReturnType<typeof createAdminSupabase>,
  row: {
    tenant_id: string;
    product_sku: string;
    channel: ContentChannel;
    title: string;
    body: string;
    cta: string;
    source: ContentDraftSource;
    review_status: string;
    created_by: string | null;
    author_name?: string;
  },
): Promise<{
  data: Record<string, unknown> | null;
  error: string | null;
  storedAuthor: string | null;
}> {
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