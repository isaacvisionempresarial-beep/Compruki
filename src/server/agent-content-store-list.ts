import type { SavedContentDraft } from "@/server/agent-content-types";
import { mapSavedDraft } from "@/server/agent-content-store-map";
import { loadDraftRows } from "@/server/agent-content-store-list-rows";

const listDrafts = (options: Parameters<typeof loadDraftRows>[0]): Promise<SavedContentDraft[]> => loadDraftRows(options).then((rows) => rows.map((row) => mapSavedDraft(row))).catch(() => []);

export const listContentDrafts = (sku?: string, limit = 12) => listDrafts({ sku, limit });
export const listPendingContentDrafts = (limit = 8) => listDrafts({ pendingOnly: true, limit });
