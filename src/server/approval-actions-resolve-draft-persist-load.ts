import { createAdminSupabase } from "@/lib/supabase/admin";
import { draftReviewSchemaHint } from "@/server/approval-actions-resolve-draft-shared";

export type PendingContentDraftRow = {
  id: string;
  product_sku: string;
  channel: string;
  title: string;
  body: string;
  cta: string;
};

export async function loadPendingContentDraft(
  tenantId: string,
  id: string,
): Promise<{ error: string | null; draft: PendingContentDraftRow | null }> {
  const supabase = createAdminSupabase();
  const { data: current, error: loadError } = await supabase
    .from("content_drafts")
    .select("id, product_sku, channel, title, body, cta")
    .eq("tenant_id", tenantId)
    .eq("id", id)
    .eq("review_status", "pending")
    .maybeSingle();

  if (loadError) {
    return {
      error: draftReviewSchemaHint(loadError.message) ?? loadError.message,
      draft: null,
    };
  }
  if (!current) return { error: "Ese borrador ya no está pendiente.", draft: null };
  return { error: null, draft: current as PendingContentDraftRow };
}
