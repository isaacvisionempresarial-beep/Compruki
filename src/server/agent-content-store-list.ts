import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { SavedContentDraft } from "@/server/agent-content-types";
import {
  type DraftListRow,
  isOptionalDraftColumn,
  mapSavedDraft,
} from "@/server/agent-content-store-map";

const DRAFT_LIST_COLUMNS =
  "id, product_sku, channel, title, body, cta, source, review_status, reviewed_by, reviewed_at, author_name, created_at";
const DRAFT_LIST_COLUMNS_WITHOUT_AUTHOR =
  "id, product_sku, channel, title, body, cta, source, review_status, reviewed_by, reviewed_at, created_at";
const DRAFT_LIST_COLUMNS_WITHOUT_REVIEWER =
  "id, product_sku, channel, title, body, cta, source, review_status, created_at";

async function loadDraftRows(options: { sku?: string; pendingOnly?: boolean; limit: number }) {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const columnSets = [DRAFT_LIST_COLUMNS, DRAFT_LIST_COLUMNS_WITHOUT_AUTHOR, DRAFT_LIST_COLUMNS_WITHOUT_REVIEWER];

  for (const columns of columnSets) {
    let query = supabase
      .from("content_drafts")
      .select(columns)
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false })
      .limit(options.limit);
    if (options.pendingOnly) query = query.eq("review_status", "pending");
    if (options.sku?.trim()) query = query.eq("product_sku", options.sku.trim().toUpperCase());
    const { data, error } = await query;
    if (!error) return (data ?? []) as unknown as DraftListRow[];
    if (!isOptionalDraftColumn(error.message)) return [];
  }

  return [];
}

export async function listContentDrafts(sku?: string, limit = 12): Promise<SavedContentDraft[]> {
  try {
    const rows = await loadDraftRows({ sku, limit });
    return rows.map((row) => mapSavedDraft(row));
  } catch {
    return [];
  }
}

export async function listPendingContentDrafts(limit = 8): Promise<SavedContentDraft[]> {
  try {
    const rows = await loadDraftRows({ pendingOnly: true, limit });
    return rows.map((row) => mapSavedDraft(row));
  } catch {
    return [];
  }
}