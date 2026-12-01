import { createAdminSupabase } from "@/lib/supabase/admin";

export async function updateContentDraftReviewWithoutReviewedBy(input: {
  tenantId: string;
  id: string;
  reviewStatus: "approved" | "rejected";
  title: string;
  body: string;
  cta: string;
}) {
  const supabase = createAdminSupabase();
  return supabase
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
}
