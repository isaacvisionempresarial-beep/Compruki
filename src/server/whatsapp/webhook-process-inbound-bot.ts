export function scheduleWhatsAppBotInbound(input: {
  tenantId: string;
  fromPhone: string;
  contactName: string;
  body: string;
}) {
  const { tenantId, fromPhone, contactName, body } = input;
  // Bot AG-11: auto-respuesta sin bloquear el ACK a Meta.
  void (async () => {
    try {
      const { handleWhatsAppBotInbound, runWhatsAppBotMaintenance } = await import(
        "@/server/whatsapp-bot"
      );
      const { listInboxConversationsByPhones } = await import("@/server/whatsapp-inbox");
      const found = await listInboxConversationsByPhones(tenantId, [fromPhone]).catch(() => []);
      await handleWhatsAppBotInbound({
        tenantId,
        conversationId: found[0]?.id ?? null,
        phone: fromPhone,
        contactName,
        body,
      });
      await runWhatsAppBotMaintenance(tenantId, {
        reengageLimit: 5,
        handoffLimit: 8,
      });
    } catch {
      /* no tumba el webhook */
    }
  })();
}
