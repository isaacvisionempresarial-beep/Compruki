import {
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { getPilotTenantId } from "@/server/tenant";
import { CATEGORIES } from "@/server/tenant-quick-replies-shared";
import {
  insertTenantQuickReplyRow,
  updateTenantQuickReplyRow,
} from "@/server/tenant-quick-replies-write-upsert-db";

export async function upsertTenantQuickReply(input: {
  id?: string;
  tenantId?: string;
  category: string;
  label: string;
  body: string;
  enabled?: boolean;
  sortOrder?: number;
}): Promise<{ error: string | null; id: string | null }> {
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const category = CATEGORIES.has(input.category as QuickReplyCategory)
    ? (input.category as QuickReplyCategory)
    : "general";
  const label = input.label.trim().slice(0, 80);
  const body = input.body.trim().slice(0, 1200);
  if (!label || !body) return { error: "Etiqueta y texto son obligatorios.", id: null };

  const payload = {
    tenant_id: tenantId,
    category,
    label,
    body,
    enabled: input.enabled !== false,
    sort_order: Math.max(0, Math.min(9999, Number(input.sortOrder ?? 100) || 100)),
    updated_at: new Date().toISOString(),
  };

  if (input.id) {
    return updateTenantQuickReplyRow(tenantId, input.id, payload);
  }
  return insertTenantQuickReplyRow(payload);
}
