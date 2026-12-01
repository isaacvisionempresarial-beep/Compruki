import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { SavedContentDraft } from "@/server/agent-content-types";
import { DRAFT_COLUMN_SETS } from "@/server/agent-content-store-columns";
import { type DraftListRow, isOptionalDraftColumn, mapSavedDraft } from "@/server/agent-content-store-map";

async function loadDraftRows(options: { sku?: string; pendingOnly?: boolean; limit: number }) {
  const tenantId = await getPilotTenantId(), supabase = createAdminSupabase();
  for (const columns of DRAFT_COLUMN_SETS) {
    let query = supabase.from("content_drafts").select(columns).eq("tenant_id", tenantId).order("created_at", { ascending: false }).limit(options.limit);
    if (options.pendingOnly) query = query.eq("review_status", "pending");
    if (options.sku?.trim()) query = query.eq("product_sku", options.sku.trim().toUpperCase());
    const { data, error } = await query;
    if (!error) return (data ?? []) as unknown as DraftListRow[]; if (!isOptionalDraftColumn(error.message)) break;
  }
  return [];
}

const listDrafts = (options: Parameters<typeof loadDraftRows>[0]): Promise<SavedContentDraft[]> => loadDraftRows(options).then((rows) => rows.map((row) => mapSavedDraft(row))).catch(() => []);

export const listContentDrafts = (sku?: string, limit = 12) => listDrafts({ sku, limit });
export const listPendingContentDrafts = (limit = 8) => listDrafts({ pendingOnly: true, limit });
