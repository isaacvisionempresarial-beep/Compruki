import { createAdminSupabase } from "@/lib/supabase/admin";
import { createFollowup } from "@/server/followups";
import { listInboxMessages, sendInboxText } from "@/server/whatsapp-inbox";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { patchConversationBot } from "@/server/whatsapp-bot-state";

export async function escalateToCrm(
  tenantId: string,
  phone: string,
  customerName: string,
  lastBody: string,
) {
  await createFollowup({
    phone,
    customerName,
    orderNumber: "",
    note: `Bot WA · handoff tras espera. Último mensaje: ${lastBody.slice(0, 180)}`,
    stage: "contactar",
    assignedTo: "",
    dueAt: new Date().toISOString().slice(0, 10),
    priority: "high",
    createdBy: BOT_ACTOR,
  }).catch(() => undefined);
  void tenantId;
}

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
    if (row.human_took_over_at || row.bot_mode === "human") continue;
    const conversationId = String(row.id);
    const phone = String(row.phone ?? "");
    const contactName = String(row.contact_name ?? "");
    const messages = await listInboxMessages(tenantId, conversationId, 12).catch(() => []);
    const lastInbound = [...messages].reverse().find((m) => m.direction === "inbound");
    const lastBody = lastInbound?.body?.trim() || "Sin mensaje reciente";
    await escalateToCrm(tenantId, phone, contactName, lastBody);
    await patchConversationBot(tenantId, conversationId, {
      bot_mode: "paused",
      bot_escalated_at: new Date().toISOString(),
    });
    try {
      await sendInboxText({
        tenantId,
        conversationId,
        body: "Dejé tu caso en seguimiento CRM para que un asesor te contacte pronto. Gracias por tu paciencia.",
        actorName: BOT_ACTOR,
      });
    } catch {
      /* ventana cerrada */
    }
    escalated += 1;
  }
  return { scanned, escalated };
}