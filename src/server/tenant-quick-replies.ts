import {
  INBOX_QUICK_REPLIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

const CATEGORIES = new Set<QuickReplyCategory>([
  "saludo",
  "catalogo",
  "pedido",
  "espera",
  "cierre",
  "general",
]);

function missingTable(message: string) {
  return /tenant_quick_replies|schema cache|does not exist/i.test(message);
}

function mapRow(row: Record<string, unknown>): InboxQuickReply {
  const categoryRaw = String(row.category ?? "general");
  const category = CATEGORIES.has(categoryRaw as QuickReplyCategory)
    ? (categoryRaw as QuickReplyCategory)
    : "general";
  return {
    id: String(row.id),
    category,
    label: String(row.label ?? ""),
    text: String(row.body ?? ""),
  };
}

export async function probeTenantQuickRepliesTable(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("tenant_quick_replies").select("id").limit(1);
    if (!error) return true;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}

export async function listTenantQuickReplies(tenantId?: string): Promise<InboxQuickReply[]> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("tenant_quick_replies")
      .select("id, category, label, body, enabled, sort_order")
      .eq("tenant_id", id)
      .eq("enabled", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(200);
    if (error) {
      if (missingTable(error.message)) return INBOX_QUICK_REPLIES;
      throw new Error(error.message);
    }
    const rows = (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
    return rows.length > 0 ? rows : INBOX_QUICK_REPLIES;
  } catch {
    return INBOX_QUICK_REPLIES;
  }
}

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
