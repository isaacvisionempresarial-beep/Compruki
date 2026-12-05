export type LoyaltySettings = {
  enabled: boolean;
  /** Puntos por cada 1000 COP del valor de producto (sin flete interno). */
  pointsPer1000Cop: number;
  /** COP de descuento por cada punto canjeado. */
  copPerPoint: number;
  minRedeemPoints: number;
  maxRedeemPercent: number;
  /** Si true, resta unitShipping del precio al calcular puntos. */
  excludeShipping: boolean;
};

export type LoyaltyLedgerReason = "earn" | "reverse_earn" | "redeem" | "restore_redeem" | "adjust";

export type LoyaltyLedgerEntry = {
  id: string;
  userId: string;
  orderId: string;
  orderNumber: string;
  delta: number;
  reason: LoyaltyLedgerReason;
  note: string;
  createdAt: string;
};

export const DEFAULT_LOYALTY_SETTINGS: LoyaltySettings = {
  enabled: true,
  pointsPer1000Cop: 10,
  copPerPoint: 10,
  minRedeemPoints: 50,
  maxRedeemPercent: 30,
  excludeShipping: true,
};
