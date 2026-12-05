import { loyaltyRedeemQuote } from "@/lib/loyalty-math";
import type { StoreOrder } from "@/lib/store-order";
import { getLoyaltyBalance, redeemLoyaltyForOrder } from "@/server/loyalty-ledger";
import { getLoyaltySettings } from "@/server/loyalty-settings";

/** Aplica canje de puntos al pedido recién creado (idempotente por order_id). */
export async function applyLoyaltyRedeemOnPlace(order: StoreOrder, requestedPoints: number): Promise<{
  error: string | null;
  order: StoreOrder;
}> {
  const want = Math.floor(requestedPoints || 0);
  if (want <= 0 || !order.customerUserId) return { error: null, order };
  const [settings, balance] = await Promise.all([
    getLoyaltySettings(),
    getLoyaltyBalance(order.customerUserId),
  ]);
  const baseTotal = Math.max(0, order.total - (order.sameShipDiscountCop ?? 0));
  const quote = loyaltyRedeemQuote(settings, balance, baseTotal, want);
  if (quote.error) return { error: quote.error, order };
  if (quote.points <= 0) return { error: null, order };
  const redeemed = await redeemLoyaltyForOrder({
    userId: order.customerUserId,
    orderId: order.id,
    orderNumber: order.number,
    points: quote.points,
    note: `Canje ${quote.points} pts (−${quote.discountCop} COP) en ${order.number}`,
  });
  if (redeemed.error) return { error: redeemed.error, order };
  return {
    error: null,
    order: {
      ...order,
      pointsRedeemed: quote.points,
      pointsDiscountCop: quote.discountCop,
      history: [
        ...order.history,
        {
          id: `pts_${Date.now().toString(36)}`,
          at: new Date().toISOString(),
          actorName: "Puntos Compruki",
          summary: `Canje de ${quote.points} puntos (−${quote.discountCop.toLocaleString("es-CO")} COP) al recibir.`,
        },
      ],
    },
  };
}
