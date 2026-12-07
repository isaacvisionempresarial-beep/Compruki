export type GroupedPurchaseDiscountMode = "fixed" | "percent";

export type GroupedPurchaseSettings = {
  enabled: boolean;
  /** fixed = COP fijo; percent = % sobre (precio − flete), redondeado al mil. */
  mode: GroupedPurchaseDiscountMode;
  /** Descuento COP por cada unidad adicional (modo fixed). */
  sameShipDiscountCop: number;
  /** Porcentaje 5–10 sobre precio menos flete de todos los productos del mismo envío (modo percent). */
  sameShipDiscountPercent: number;
};

export const DEFAULT_GROUPED_PURCHASE_SETTINGS: GroupedPurchaseSettings = {
  enabled: true,
  mode: "fixed",
  sameShipDiscountCop: 5000,
  sameShipDiscountPercent: 5,
};

export const GROUPED_PURCHASE_PERCENT_MIN = 5;
export const GROUPED_PURCHASE_PERCENT_MAX = 10;
