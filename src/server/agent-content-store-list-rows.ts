import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { DRAFT_COLUMN_SETS } from "@/server/agent-content-store-columns";
import { type DraftListRow, isOptionalDraftColumn } from "@/server/agent-content-store-map";

export async function loadDraftRows(options: { sku?: string; pendingOnly?: boolean; limit: number }) {
  const tenantId = await getPilotTenantId(), supabase = createAdminSupabase(), sku = options.sku?.trim().toUpperCase();
  for (const columns of DRAFT_COLUMN_SETS) {
    let query = supabase.from("content_drafts").select(columns).eq("tenant_id", tenantId).order("created_at", { ascending: false }).limit(options.limit);
    if (options.pendingOnly) query = query.eq("review_status", "pending"); if (sku) query = query.eq("product_sku", sku);
    const { data, error } = await query;
    if (!error) return (data ?? []) as unknown as DraftListRow[]; if (!isOptionalDraftColumn(error.message)) break;
  }
  return [];
}
