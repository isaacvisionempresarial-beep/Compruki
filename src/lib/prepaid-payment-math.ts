import {
  groupedPurchaseValueBase,
  roundGroupedDiscountToThousand,
} from "@/lib/grouped-purchase-math";
import {
  DEFAULT_PREPAID_PAYMENT_SETTINGS,
  PREPAID_PAYMENT_PERCENT_MAX,
  PREPAID_PAYMENT_PERCENT_MIN,
  type PrepaidPaymentSettings,
} from "@/lib/prepaid-payment-types";

export function clampPrepaidPercent(value: number): number {
  const n = Math.floor(Number.isFinite(value) ? value : PREPAID_PAYMENT_PERCENT_MIN);
  return Math.max(PREPAID_PAYMENT_PERCENT_MIN, Math.min(PREPAID_PAYMENT_PERCENT_MAX, n));
}

/** Descuento COP por unidad si prepago está activo. */
export function unitPrepaidDiscountCop(
  product: { price?: number; shipping?: number },
  settings: PrepaidPaymentSettings,
): number {
  if (!settings.enabled) return 0;
  const pct = clampPrepaidPercent(settings.discountPercent);
  const raw = (groupedPurchaseValueBase(product) * pct) / 100;
  return roundGroupedDiscountToThousand(raw);
}

export function prepaidUnitDiscountBySku(
  products: Array<{ sku: string; price?: number; shipping?: number }>,
  settings: PrepaidPaymentSettings,
): Record<string, number> {
  if (!settings.enabled) return {};
  return Object.fromEntries(
    products.map((product) => [product.sku, unitPrepaidDiscountCop(product, settings)]),
  );
}

export function prepaidDiscountCop(
  lines: Array<{ sku: string; quantity: number }>,
  unitBySku: Record<string, number>,
): number {
  let discount = 0;
  for (const line of lines) {
    const qty = Math.max(0, Math.floor(line.quantity));
    if (qty <= 0) continue;
    discount += qty * Math.max(0, Math.floor(unitBySku[line.sku] ?? 0));
  }
  return discount;
}

export function prepaidDiscountLabel(settings: PrepaidPaymentSettings = DEFAULT_PREPAID_PAYMENT_SETTINGS): string {
  if (!settings.enabled) return "";
  const pct = clampPrepaidPercent(settings.discountPercent);
  return `${pct}% de descuento por pago anticipado`;
}
