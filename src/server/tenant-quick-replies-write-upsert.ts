import {
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { CATEGORIES, missingTable } from "@/server/tenant-quick-replies-shared";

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

  const supabase = createAdminSupabase();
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
    const { error } = await supabase
      .from("tenant_quick_replies")
      .update(payload)
      .eq("tenant_id", tenantId)
      .eq("id", input.id);
    if (error) {
      if (missingTable(error.message)) {
        return { error: "Falta la migración 026_tenant_quick_replies.sql.", id: null };
      }
      return { error: error.message, id: null };
    }
    return { error: null, id: input.id };
  }

  const { data, error } = await supabase
    .from("tenant_quick_replies")
    .insert(payload)
    .select("id")
    .maybeSingle();
  if (error) {
    if (missingTable(error.message)) {
      return { error: "Falta la migración 026_tenant_quick_replies.sql.", id: null };
    }
    return { error: error.message, id: null };
  }
  return { error: null, id: data?.id ? String(data.id) : null };
}