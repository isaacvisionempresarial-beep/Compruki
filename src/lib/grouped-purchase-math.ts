import { dropiShipGroupKey } from "@/lib/dropi-ship-group";
import { formatCop } from "@/lib/format";
import {
  GROUPED_PURCHASE_PERCENT_MAX,
  GROUPED_PURCHASE_PERCENT_MIN,
  type GroupedPurchaseSettings,
} from "@/lib/grouped-purchase-types";

export type ShipMoneyProduct = {
  sku: string;
  dropiShipGroupId?: string;
  price?: number;
  cost?: number;
  shipping?: number;
  /** Descuento COP ya calculado por unidad adicional (opcional). */
  unitDiscountCop?: number;
};

type ShipLine = {
  quantity: number;
  product: ShipMoneyProduct | null | undefined;
};

export function clampGroupedPercent(value: number): number {
  const n = Math.floor(Number.isFinite(value) ? value : GROUPED_PURCHASE_PERCENT_MIN);
  return Math.max(GROUPED_PURCHASE_PERCENT_MIN, Math.min(GROUPED_PURCHASE_PERCENT_MAX, n));
}

/** Valor del producto antes de flete interno y costo proveedor. */
export function groupedPurchaseValueBase(product: Pick<ShipMoneyProduct, "price" | "cost" | "shipping">): number {
  const price = Math.max(0, Math.round(product.price ?? 0));
  const cost = Math.max(0, Math.round(product.cost ?? 0));
  const shipping = Math.max(0, Math.round(product.shipping ?? 0));
  return Math.max(0, price - shipping - cost);
}

export function unitSameShipDiscountCop(
  product: Pick<ShipMoneyProduct, "price" | "cost" | "shipping" | "unitDiscountCop">,
  settings: GroupedPurchaseSettings,
): number {
  if (!settings.enabled) return 0;
  if (typeof product.unitDiscountCop === "number" && Number.isFinite(product.unitDiscountCop)) {
    return Math.max(0, Math.floor(product.unitDiscountCop));
  }
  if (settings.mode === "percent") {
    const pct = clampGroupedPercent(settings.sameShipDiscountPercent);
    return Math.floor((groupedPurchaseValueBase(product) * pct) / 100);
  }
  return Math.max(0, Math.floor(settings.sameShipDiscountCop));
}

/** Unidades extras (después de la primera) por cada grupo de envío real (con código). */
export function sameShipExtraUnits(lines: ShipLine[]): number {
  const byGroup = new Map<string, number>();
  for (const line of lines) {
    if (!line.product) continue;
    const group = (line.product.dropiShipGroupId ?? "").trim();
    if (!group) continue;
    const key = dropiShipGroupKey({ sku: line.product.sku, dropiShipGroupId: group });
    byGroup.set(key, (byGroup.get(key) ?? 0) + Math.max(0, Math.floor(line.quantity)));
  }
  let extras = 0;
  for (const qty of byGroup.values()) {
    if (qty > 1) extras += qty - 1;
  }
  return extras;
}

/** Descuento total: la 1.ª unidad de cada grupo no descuenta; las demás sí (por su propio valor). */
export function sameShipDiscountCop(lines: ShipLine[], settings: GroupedPurchaseSettings): number {
  if (!settings.enabled) return 0;
  const groups = new Map<string, ShipLine[]>();
  for (const line of lines) {
    if (!line.product) continue;
    const group = (line.product.dropiShipGroupId ?? "").trim();
    if (!group) continue;
    const key = dropiShipGroupKey({ sku: line.product.sku, dropiShipGroupId: group });
    const list = groups.get(key) ?? [];
    list.push(line);
    groups.set(key, list);
  }
  let discount = 0;
  for (const groupLines of groups.values()) {
    let firstLeft = 1;
    for (const line of groupLines) {
      const qty = Math.max(0, Math.floor(line.quantity));
      if (qty <= 0 || !line.product) continue;
      const takeFirst = Math.min(qty, firstLeft);
      firstLeft -= takeFirst;
      const extras = qty - takeFirst;
      if (extras <= 0) continue;
      discount += extras * unitSameShipDiscountCop(line.product, settings);
    }
  }
  return discount;
}

/** Texto para tienda / agentes / FAQ (sin nombrar proveedor). */
export function groupedPurchaseDiscountLabel(settings: GroupedPurchaseSettings): string {
  if (!settings.enabled) return "";
  if (settings.mode === "percent") {
    const pct = clampGroupedPercent(settings.sameShipDiscountPercent);
    return `${pct}% de descuento por cada producto adicional`;
  }
  if (settings.sameShipDiscountCop <= 0) return "";
  return `${formatCop(settings.sameShipDiscountCop)} de descuento por cada producto adicional`;
}

export function groupedPurchaseFaqAnswer(settings: GroupedPurchaseSettings): string {
  if (!settings.enabled) {
    return "Hoy no hay descuento automático por pedir varios juntos. Sí puedes agregar productos del mismo envío para que salgan en un solo despacho. El detalle te lo confirma un asesor. Nadie cobra por este chat.";
  }
  const label = groupedPurchaseDiscountLabel(settings);
  if (settings.mode === "percent") {
    return `Sí. Si agregas otro producto que sale en el mismo envío, aplica compra agrupada: ${label} (sobre el valor del producto, sin flete interno ni costo de proveedor). En el carrito y al pagar ves el monto exacto. Nadie cobra por este chat.`;
  }
  return `Sí. Si agregas otro producto que sale en el mismo envío, aplica compra agrupada: ${label}. En el carrito y al pagar ves el descuento. Nadie cobra por este chat.`;
}

export function groupedPurchaseBrandNote(settings: GroupedPurchaseSettings): string {
  if (!settings.enabled) {
    return "Compras agrupadas: puedes recomendar productos del mismo envío para un solo despacho; hoy el descuento automático está apagado. No inventes montos ni nombres de proveedor.";
  }
  return `Compras agrupadas: recomienda productos del mismo envío. Descuento activo: ${groupedPurchaseDiscountLabel(settings)}. No inventes otro % o valor; no nombres al proveedor ni Dropi.`;
}
