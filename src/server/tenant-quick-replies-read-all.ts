import {
  INBOX_QUICK_REPLIES,
  type InboxQuickReply,
} from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { mapRow, missingTable } from "@/server/tenant-quick-replies-shared";

/** Incluye pausadas (panel de gestión). */
export async function listTenantQuickRepliesAll(tenantId?: string): Promise<
  Array<InboxQuickReply & { enabled: boolean; sortOrder: number }>
> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("tenant_quick_replies")
      .select("id, category, label, body, enabled, sort_order")
      .eq("tenant_id", id)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(300);
    if (error) {
      if (missingTable(error.message)) {
        return INBOX_QUICK_REPLIES.map((row, i) => ({
          ...row,
          enabled: true,
          sortOrder: (i + 1) * 10,
        }));
      }
      throw new Error(error.message);
    }
    return (data ?? []).map((row) => {
      const mapped = mapRow(row as Record<string, unknown>);
      return {
        ...mapped,
        enabled: (row as { enabled?: boolean }).enabled !== false,
        sortOrder: Number((row as { sort_order?: number }).sort_order ?? 100),
      };
    });
  } catch {
    return INBOX_QUICK_REPLIES.map((row, i) => ({
      ...row,
      enabled: true,
      sortOrder: (i + 1) * 10,
    }));
  }
}
