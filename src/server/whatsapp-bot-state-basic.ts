import type { InboxConversation } from "@/server/whatsapp-inbox-core";

/** Estado del bot cuando faltan las columnas de bot en la DB. */
export function basicBotState(basic: InboxConversation) {
  return {
    id: basic.id, phone: basic.phone, contactName: basic.contactName, botMode: "auto" as const,
    botHandoffStartedAt: null as string | null, botEscalatedAt: null as string | null,
    humanTookOverAt: null as string | null, assignedTo: basic.assignedTo,
  };
}
