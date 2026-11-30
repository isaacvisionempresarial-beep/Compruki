import {
  INBOX_QUICK_REPLIES,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies-read";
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

export async function ensureQuickReplySeeds(tenantId?: string): Promise<number> {
  const id = tenantId ?? (await getPilotTenantId());
  const ready = await probeTenantQuickRepliesTable();
  if (!ready) return 0;
  try {
    const supabase = createAdminSupabase();
    const { count, error } = await supabase
      .from("tenant_quick_replies")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", id);
    if (error || (count ?? 0) > 0) return 0;
  } catch {
    return 0;
  }
  let added = 0;
  for (const [index, seed] of INBOX_QUICK_REPLIES.entries()) {
    const result = await upsertTenantQuickReply({
      tenantId: id,
      category: seed.category,
      label: seed.label,
      body: seed.text,
      enabled: true,
      sortOrder: (index + 1) * 10,
    });
    if (!result.error) added += 1;
  }
  return added;
}

export async function deleteTenantQuickReply(
  id: string,
  tenantId?: string,
): Promise<{ error: string | null }> {
  const tid = tenantId ?? (await getPilotTenantId());
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenant_quick_replies")
    .delete()
    .eq("tenant_id", tid)
    .eq("id", id);
  if (error) {
    if (missingTable(error.message)) {
      return { error: "Falta la migración 026_tenant_quick_replies.sql." };
    }
    return { error: error.message };
  }
  return { error: null };
}
