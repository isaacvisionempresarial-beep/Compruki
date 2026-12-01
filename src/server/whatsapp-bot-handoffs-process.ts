import { createAdminSupabase } from "@/lib/supabase/admin";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { escalateTimedHandoffRow } from "@/server/whatsapp-bot-handoffs-process-one";

/**
 * Escala a CRM los handoffs que ya cumplieron el tiempo, sin esperar otro mensaje del cliente.
 * Sin esto, si el cliente deja de escribir, el caso nunca pasa a CRM.
 */
export async function processTimedBotHandoffs(tenantId: string, limit = 20) {
  const settings = await readWhatsAppBotSettings(tenantId);
  if (!settings.enabled || !settings.tableReady) {
    return { scanned: 0, escalated: 0 };
  }
  const supabase = createAdminSupabase();
  const cutoff = new Date(
    Date.now() - settings.handoffEscalateMinutes * 60_000,
  ).toISOString();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .select(
      "id, phone, contact_name, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at",
    )
    .eq("tenant_id", tenantId)
    .neq("status", "closed")
    .not("bot_handoff_started_at", "is", null)
    .is("bot_escalated_at", null)
    .lte("bot_handoff_started_at", cutoff)
    .order("bot_handoff_started_at", { ascending: true })
    .limit(Math.min(80, Math.max(1, limit * 2)));
  if (error || !data) return { scanned: 0, escalated: 0 };

  let scanned = 0;
  let escalated = 0;
  for (const row of data) {
    if (escalated >= limit) break;
    scanned += 1;
    if (await escalateTimedHandoffRow(tenantId, row)) escalated += 1;
  }
  return { scanned, escalated };
}
