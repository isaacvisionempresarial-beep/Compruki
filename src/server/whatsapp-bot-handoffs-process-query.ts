import { createAdminSupabase } from "@/lib/supabase/admin";

export async function listDueHandoffRows(tenantId: string, handoffEscalateMinutes: number, limit: number) {
  const cutoff = new Date(Date.now() - handoffEscalateMinutes * 60_000).toISOString();
  const { data, error } = await createAdminSupabase().from("whatsapp_conversations")
    .select("id, phone, contact_name, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at")
    .eq("tenant_id", tenantId).neq("status", "closed").not("bot_handoff_started_at", "is", null)
    .is("bot_escalated_at", null).lte("bot_handoff_started_at", cutoff)
    .order("bot_handoff_started_at", { ascending: true })
    .limit(Math.min(80, Math.max(1, limit * 2)));
  return error || !data ? null : data;
}
