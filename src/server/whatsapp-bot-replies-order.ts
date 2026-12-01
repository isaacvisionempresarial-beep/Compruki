import { recentOrdersForPhone } from "@/lib/crm-contacts";
import { listOrders } from "@/server/order-store";
import type { BotIntent } from "@/server/whatsapp-bot-core";

export async function buildOrderReply(input: {
  phone: string;
  intent: BotIntent;
}): Promise<{ intent: BotIntent; reply: string | null; handoff: boolean } | null> {
  if (input.intent !== "order" && input.intent !== "faq") return null;

  const orders = await listOrders().catch(() => []);
  const phoneOrders = recentOrdersForPhone(orders, input.phone);
  if (phoneOrders.shown.length > 0) {
    const lines = phoneOrders.shown
      .slice(0, 3)
      .map((order) => `· ${order.number} · ${order.statusLabel}`)
      .join("\n");
    return {
      intent: "order",
      reply: `Encontré estos pedidos ligados a tu celular:\n${lines}\nSi necesitas detalle de uno, indícanos el número. Un asesor confirma incidencias.`,
      handoff: false,
    };
  }
  if (input.intent === "order") {
    return {
      intent: "order",
      reply:
        "No veo pedidos abiertos con este celular. Compártenos el número de pedido o el celular con el que compraste y un asesor lo revisa.",
      handoff: true,
    };
  }
  return null;
}
