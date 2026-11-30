import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import { markWhatsAppInboundRead } from "@/server/whatsapp/meta-client";
import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";
import { listInboxMessages } from "@/server/whatsapp-inbox-read";
import { resolveBusinessPhoneLabel } from "@/server/whatsapp/connection";

/** Texto libre solo tras un entrante del contacto en las últimas 24 h. */
export async function assertCustomerServiceWindow(tenantId: string, conversationId: string) {
  const messages = await listInboxMessages(tenantId, conversationId, 80);
  const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
  if (!lastInbound) {
    const phoneLabel = await resolveBusinessPhoneLabel(tenantId);
    const helloHint = phoneLabel
      ? `o pídele un «hola» al ${phoneLabel}`
      : "o pídele un «hola» a tu WhatsApp Business";
    throw new Error(
      `Este contacto aún no te escribió al WhatsApp de la tienda. Meta bloquea el texto libre: usa una plantilla aprobada (abajo) ${helloHint}.`,
    );
  }
  const age = Date.now() - new Date(lastInbound.createdAt).getTime();
  if (Number.isFinite(age) && age > CUSTOMER_WINDOW_MS) {
    throw new Error(
      "Pasaron más de 24 h desde su último mensaje. Usa una plantilla Meta para volver a contactarla.",
    );
  }
}

export async function markConversationRead(tenantId: string, conversationId: string) {
  const supabase = createAdminSupabase();
  await supabase
    .from("whatsapp_conversations")
    .update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);

  await signalWhatsAppReadReceipt(tenantId, conversationId, { typing: false });
}

/** Leído (+ opcional «escribiendo…») hacia Meta con el último wamid entrante. */
export async function signalWhatsAppReadReceipt(
  tenantId: string,
  conversationId: string,
  opts?: { typing?: boolean },
) {
  if (!metaWaConfigured()) return;
  try {
    const messages = await listInboxMessages(tenantId, conversationId, 40);
    const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
    const waId = lastInbound?.waMessageId?.trim() || "";
    if (!waId || waId.startsWith("local:") || !waId.startsWith("wamid")) return;
    await markWhatsAppInboundRead(requireMetaWaEnv(), waId, { typing: Boolean(opts?.typing) });
  } catch {
    // No bloquea el Inbox si Meta falla.
  }
}

export async function markAllInboxRead(tenantId: string): Promise<number> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .gt("unread_count", 0)
    .select("id");
  if (error) throw new Error(error.message);
  return data?.length ?? 0;
}