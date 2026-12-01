import type { QuickReplyCategory } from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingTable } from "@/server/tenant-quick-replies-shared";

export async function updateTenantQuickReplyRow(
  tenantId: string,
  id: string,
  payload: {
    tenant_id: string;
    category: QuickReplyCategory;
    label: string;
    body: string;
    enabled: boolean;
    sort_order: number;
    updated_at: string;
  },
): Promise<{ error: string | null; id: string | null }> {
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenant_quick_replies")
    .update(payload)
    .eq("tenant_id", tenantId)
    .eq("id", id);
  if (error) {
    if (missingTable(error.message)) {
      return { error: "Falta la migración 026_tenant_quick_replies.sql.", id: null };
    }
    return { error: error.message, id: null };
  }
  return { error: null, id };
}

export async function insertTenantQuickReplyRow(payload: {
  tenant_id: string;
  category: QuickReplyCategory;
  label: string;
  body: string;
  enabled: boolean;
  sort_order: number;
  updated_at: string;
}): Promise<{ error: string | null; id: string | null }> {
  const supabase = createAdminSupabase();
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
