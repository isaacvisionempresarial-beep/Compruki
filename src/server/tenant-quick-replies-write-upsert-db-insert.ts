import type { QuickReplyCategory } from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingTable } from "@/server/tenant-quick-replies-shared";
export async function insertTenantQuickReplyRow(payload: {
  tenant_id: string; category: QuickReplyCategory; label: string; body: string; enabled: boolean; sort_order: number; updated_at: string;
}): Promise<{ error: string | null; id: string | null }> {
  const { data, error } = await createAdminSupabase().from("tenant_quick_replies").insert(payload).select("id").maybeSingle();
  if (error) return { error: missingTable(error.message) ? "Falta la migración 026_tenant_quick_replies.sql." : error.message, id: null };
  return { error: null, id: data?.id ? String(data.id) : null };
}
