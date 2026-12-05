import { loyaltyEarnPoints } from "@/lib/loyalty-math";
import type { StoreOrder } from "@/lib/store-order";
import { earnLoyaltyForOrder, restoreLoyaltyRedeem, reverseLoyaltyForOrder } from "@/server/loyalty-ledger";
import { notifyLoyaltyPointsEarned } from "@/server/loyalty-notify";
import { getLoyaltySettings } from "@/server/loyalty-settings";

function userIdOf(order: StoreOrder) {
  return (order.customerUserId || "").trim();
}

/** Sincroniza puntos tras acciones de pedido (cobrar / quitar cobro / devolver / cancelar). */
export async function syncLoyaltyAfterOrderAction(
  previous: StoreOrder,
  next: StoreOrder,
  action: string,
): Promise<void> {
  const userId = userIdOf(next) || userIdOf(previous);
  if (!userId) return;

  const becameCollected = !previous.collected && next.collected && next.status === "entregado";
  const lostCollection =
    previous.collected && (!next.collected || next.status === "devuelto" || next.status === "cancelado");
  const cancelledPending =
    previous.status === "pendiente_confirmacion" && next.status === "cancelado";

  if (becameCollected) {
    const settings = await getLoyaltySettings();
    if (settings.enabled) {
      const points = loyaltyEarnPoints(next.lines, settings);
      if (points > 0) {
        const earned = await earnLoyaltyForOrder({
          userId,
          orderId: next.id,
          orderNumber: next.number,
          points,
          note: `+${points} pts · ${next.number} entregado y cobrado`,
        });
        if (!earned.error && !earned.skipped) {
          void notifyLoyaltyPointsEarned({ order: next, points, userId }).catch(() => undefined);
        }
      }
    }
  }

  if (lostCollection && (action === "quitar_cobro" || action === "devolver" || next.status === "devuelto")) {
    await reverseLoyaltyForOrder({
      userId,
      orderId: next.id,
      orderNumber: next.number,
      note: action === "devolver" ? `Reverso ${next.number} por devolución` : `Reverso ${next.number} (cobro anulado)`,
    });
  }

  if (cancelledPending || (action === "cancelar" && next.status === "cancelado")) {
    if ((previous.pointsRedeemed ?? 0) > 0 || (next.pointsRedeemed ?? 0) > 0) {
      await restoreLoyaltyRedeem({
        userId,
        orderId: next.id,
        orderNumber: next.number,
        note: `Restaura canje de ${next.number} por cancelación`,
      });
    }
  }
}
