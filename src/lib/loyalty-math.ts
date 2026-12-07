import type { LoyaltySettings } from "@/lib/loyalty-types";

export type LoyaltyLine = {
  unitPrice: number;
  quantity: number;
  unitShipping?: number;
};

/** Valor de producto elegible: precio comprado, sin flete interno ni costo. */
export function loyaltyEarnBase(lines: LoyaltyLine[], excludeShipping: boolean): number {
  let total = 0;
  for (const line of lines) {
    const shipping = excludeShipping && typeof line.unitShipping === "number" ? Math.max(0, line.unitShipping) : 0;
    const unit = Math.max(0, Math.round(line.unitPrice) - Math.round(shipping));
    const qty = Number.isFinite(line.quantity) ? Math.max(0, Math.floor(line.quantity)) : 0;
    total += unit * qty;
  }
  return total;
}

export function loyaltyPointsFromBase(baseCop: number, settings: Pick<LoyaltySettings, "pointsPer1000Cop" | "enabled">): number {
  if (!settings.enabled || settings.pointsPer1000Cop <= 0 || baseCop <= 0) return 0;
  return Math.floor((baseCop / 1000) * settings.pointsPer1000Cop);
}

export function loyaltyEarnPoints(lines: LoyaltyLine[], settings: LoyaltySettings): number {
  return loyaltyPointsFromBase(loyaltyEarnBase(lines, settings.excludeShipping), settings);
}

export function orderCustomerPayable(
  total: number,
  pointsDiscountCop = 0,
  sameShipDiscountCop = 0,
  prepaidDiscountCop = 0,
): number {
  return Math.max(
    0,
    Math.round(total) -
      Math.max(0, Math.round(pointsDiscountCop)) -
      Math.max(0, Math.round(sameShipDiscountCop)) -
      Math.max(0, Math.round(prepaidDiscountCop)),
  );
}

/** Tope y descuento al canjear puntos sobre el total de productos. */
export function loyaltyRedeemQuote(
  settings: LoyaltySettings,
  balance: number,
  orderTotal: number,
  requestedPoints: number,
): { error: string | null; points: number; discountCop: number } {
  if (!settings.enabled) return { error: "Los puntos no están activos.", points: 0, discountCop: 0 };
  const want = Math.max(0, Math.floor(requestedPoints || 0));
  if (want === 0) return { error: null, points: 0, discountCop: 0 };
  if (balance < settings.minRedeemPoints) {
    return { error: `Necesitas al menos ${settings.minRedeemPoints} puntos para canjear.`, points: 0, discountCop: 0 };
  }
  if (want < settings.minRedeemPoints) {
    return { error: `El canje mínimo es de ${settings.minRedeemPoints} puntos.`, points: 0, discountCop: 0 };
  }
  if (want > balance) return { error: "No tienes tantos puntos.", points: 0, discountCop: 0 };
  const maxByPercent = Math.floor((Math.max(0, orderTotal) * settings.maxRedeemPercent) / 100);
  const maxByPoints = Math.floor(maxByPercent / Math.max(1, settings.copPerPoint));
  const points = Math.min(want, maxByPoints);
  if (points < settings.minRedeemPoints) {
    return { error: "Con el tope de canje de este pedido no alcanza el mínimo de puntos.", points: 0, discountCop: 0 };
  }
  const discountCop = Math.min(maxByPercent, points * settings.copPerPoint);
  return { error: null, points, discountCop };
}
