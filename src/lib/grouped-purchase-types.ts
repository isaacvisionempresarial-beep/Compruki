export type GroupedPurchaseSettings = {
  enabled: boolean;
  /** Descuento COP por cada unidad adicional del mismo grupo de envío. */
  sameShipDiscountCop: number;
};

export const DEFAULT_GROUPED_PURCHASE_SETTINGS: GroupedPurchaseSettings = {
  enabled: true,
  sameShipDiscountCop: 5000,
};
