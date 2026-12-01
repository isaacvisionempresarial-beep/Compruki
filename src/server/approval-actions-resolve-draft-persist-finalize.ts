import { createAdminSupabase } from "@/lib/supabase/admin";

export { finalizeContentDraftReview } from "@/server/approval-actions-resolve-draft-persist-finalize-update";

export async function revertContentDraftToPending(tenantId: string, id: string): Promise<void> {
  const supabase = createAdminSupabase();
  await supabase
    .from("content_drafts")
    .update({ review_status: "pending" })
    .eq("tenant_id", tenantId)
    .eq("id", id);
}
