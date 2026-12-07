export type PrepaidPaymentSettings = {
  enabled: boolean;
  /** Porcentaje 5–10 sobre precio menos flete interno. */
  discountPercent: number;
};

export const DEFAULT_PREPAID_PAYMENT_SETTINGS: PrepaidPaymentSettings = {
  enabled: false,
  discountPercent: 5,
};

export const PREPAID_PAYMENT_PERCENT_MIN = 5;
export const PREPAID_PAYMENT_PERCENT_MAX = 10;

export type CheckoutPaymentMethod = "contra_entrega" | "prepago";
