import type { StoreOrder } from "@/lib/store-order";
import { getLoyaltyBalance } from "@/server/loyalty-ledger";
import { getPilotTenantId } from "@/server/tenant";

/** Avisa al cliente por WhatsApp (si hay ventana 24h) y push web al ganar puntos. */
export async function notifyLoyaltyPointsEarned(input: {
  order: StoreOrder;
  points: number;
  userId: string;
}): Promise<void> {
  if (input.points <= 0 || !input.userId) return;
  const [tenantId, balance] = await Promise.all([getPilotTenantId(), getLoyaltyBalance(input.userId)]);
  const message = [
    `¡Sumaste ${input.points} puntos Compruki por tu pedido ${input.order.number}!`,
    `Saldo actual: ${balance} puntos.`,
    `Puedes canjearlos en tu próxima compra (descuentan del total al recibir).`,
  ].join(" ");

  await Promise.allSettled([
    notifyLoyaltyWhatsApp(tenantId, input.order, message),
    notifyLoyaltyPush(input.userId, input.order, input.points, balance),
  ]);
}

async function notifyLoyaltyWhatsApp(tenantId: string, order: StoreOrder, message: string) {
  const phone = (order.phone || "").trim();
  if (!phone) return;
  try {
    const { openConversationByPhone, sendInboxText } = await import("@/server/whatsapp-inbox");
    const conversation = await openConversationByPhone(tenantId, phone, order.customerName || "");
    await sendInboxText({
      tenantId,
      conversationId: conversation.id,
      body: message,
      actorName: "Puntos Compruki",
    });
  } catch {
    // Fuera de ventana 24h o WA no listo: no bloquea el cobro.
  }
}

async function notifyLoyaltyPush(userId: string, order: StoreOrder, points: number, balance: number) {
  try {
    const { ensureVapid } = await import("@/server/push/send-core-vapid");
    if (!ensureVapid()) return;
    const { listCustomerPush, deleteCustomerPushByEndpoint } = await import("@/server/push/customer-subscriptions");
    const { sendNotification } = await import("web-push");
    const rows = await listCustomerPush(userId);
    if (rows.length === 0) return;
    const body = JSON.stringify({
      title: "Puntos Compruki",
      body: `+${points} pts por ${order.number}. Saldo: ${balance}. Canjea en tu próxima compra.`,
      url: "/tienda/cuenta",
      kind: "loyalty_earn",
      orderId: order.id,
    });
    await Promise.all(
      rows.map(async (row) => {
        try {
          await sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }, body, {
            TTL: 60 * 60 * 24,
            urgency: "normal",
          });
        } catch (error) {
          const status = error && typeof error === "object" && "statusCode" in error
            ? Number((error as { statusCode?: number }).statusCode)
            : 0;
          if (status === 404 || status === 410) await deleteCustomerPushByEndpoint(row.endpoint);
        }
      }),
    );
  } catch {
    /* push opcional */
  }
}
