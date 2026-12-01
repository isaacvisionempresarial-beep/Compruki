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

export async function finalizeContentDraftReview(input: {
  tenantId: string;
  id: string;
  reviewStatus: "approved" | "rejected";
  title: string;
  body: string;
  cta: string;
  reviewedBy: string;
  reviewedAt: string;
}): Promise<{ error: string | null; draft: PendingContentDraftRow | null }> {
  const supabase = createAdminSupabase();
  let { data, error } = await supabase
    .from("content_drafts")
    .update({
      review_status: input.reviewStatus,
      title: input.title,
      body: input.body,
      cta: input.cta,
      reviewed_by: input.reviewedBy,
      reviewed_at: input.reviewedAt,
    })
    .eq("tenant_id", input.tenantId)
    .eq("id", input.id)
    .eq("review_status", "pending")
    .select("id, product_sku, channel, title, body, cta")
    .maybeSingle();

  if (error && (error.message.includes("reviewed_by") || error.message.includes("reviewed_at"))) {
    const retry = await supabase
      .from("content_drafts")
      .update({
        review_status: input.reviewStatus,
        title: input.title,
        body: input.body,
        cta: input.cta,
      })
      .eq("tenant_id", input.tenantId)
      .eq("id", input.id)
      .eq("review_status", "pending")
      .select("id, product_sku, channel, title, body, cta")
      .maybeSingle();
    data = retry.data;
    error = retry.error;
  }

  if (error) {
    return {
      error: draftReviewSchemaHint(error.message) ?? error.message,
      draft: null,
    };
  }
  if (!data) return { error: "Ese borrador ya no está pendiente.", draft: null };
  return { error: null, draft: data as PendingContentDraftRow };
}

export async function revertContentDraftToPending(tenantId: string, id: string): Promise<void> {
  const supabase = createAdminSupabase();
  await supabase
    .from("content_drafts")
    .update({ review_status: "pending" })
    .eq("tenant_id", tenantId)
    .eq("id", id);
}