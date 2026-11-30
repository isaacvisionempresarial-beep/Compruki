export type PlaceOrderState = { error: string | null };

export type UpdateOrderState = { error: string | null; orderId: string | null };

export type SkuCostState = { error: string | null; saved: number; scope: "cuentan" | "fuera" | null };