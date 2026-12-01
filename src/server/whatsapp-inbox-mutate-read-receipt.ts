import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import { markWhatsAppInboundRead } from "@/server/whatsapp/meta-client";
import { listInboxMessages } from "@/server/whatsapp-inbox-read";

/** Leído (+ opcional «escribiendo…») hacia Meta con el último wamid entrante. */
export async function signalWhatsAppReadReceipt(tenantId: string, conversationId: string, opts?: { typing?: boolean }) {
  if (!metaWaConfigured()) return;
  try {
    const waId = [...(await listInboxMessages(tenantId, conversationId, 40))].reverse().find((msg) => msg.direction === "inbound")?.waMessageId?.trim() || "";
    if (!waId || waId.startsWith("local:") || !waId.startsWith("wamid")) return;
    await markWhatsAppInboundRead(requireMetaWaEnv(), waId, { typing: Boolean(opts?.typing) });
  } catch { /* No bloquea el Inbox si Meta falla. */ }
}
