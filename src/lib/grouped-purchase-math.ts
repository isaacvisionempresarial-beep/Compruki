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
  /** Descuento COP por unidad (precalculado en servidor; opcional). */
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

/** Valor del producto para % de compra agrupada: precio publicado menos flete interno. */
export function groupedPurchaseValueBase(product: Pick<ShipMoneyProduct, "price" | "shipping">): number {
  const price = Math.max(0, Math.round(product.price ?? 0));
  const shipping = Math.max(0, Math.round(product.shipping ?? 0));
  return Math.max(0, price - shipping);
}

/** Redondea al mil más cercano (múltiplo de 1000). */
export function roundGroupedDiscountToThousand(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.round(value / 1000) * 1000;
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
    const raw = (groupedPurchaseValueBase(product) * pct) / 100;
    return roundGroupedDiscountToThousand(raw);
  }
  return Math.max(0, Math.floor(settings.sameShipDiscountCop));
}

function groupShipLines(lines: ShipLine[]) {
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
  return groups;
}

function groupTotalQty(groupLines: ShipLine[]) {
  return groupLines.reduce((sum, line) => sum + Math.max(0, Math.floor(line.quantity)), 0);
}

/** Unidades extras (después de la primera) por cada grupo de envío real (con código). */
export function sameShipExtraUnits(lines: ShipLine[]): number {
  let extras = 0;
  for (const groupLines of groupShipLines(lines).values()) {
    const qty = groupTotalQty(groupLines);
    if (qty > 1) extras += qty - 1;
  }
  return extras;
}

/**
 * Descuento total por compra agrupada.
 * - percent: con 2+ unidades del mismo envío, el % aplica al valor de todos esos productos.
 * - fixed: COP fijo por cada unidad adicional (la primera no descuenta).
 */
export function sameShipDiscountCop(lines: ShipLine[], settings: GroupedPurchaseSettings): number {
  if (!settings.enabled) return 0;
  let discount = 0;
  for (const groupLines of groupShipLines(lines).values()) {
    const totalQty = groupTotalQty(groupLines);
    if (totalQty < 2) continue;
    if (settings.mode === "percent") {
      for (const line of groupLines) {
        const qty = Math.max(0, Math.floor(line.quantity));
        if (qty <= 0 || !line.product) continue;
        discount += qty * unitSameShipDiscountCop(line.product, settings);
      }
      continue;
    }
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
    return `${pct}% de descuento sobre los productos del mismo envío`;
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
    return `Sí. Si pides varios productos del mismo envío, aplica compra agrupada: ${label} (sobre el precio menos el flete interno, redondeado al mil más cercano). En el carrito y al pagar ves el monto exacto. Nadie cobra por este chat.`;
  }
  return `Sí. Si agregas otro producto que sale en el mismo envío, aplica compra agrupada: ${label}. En el carrito y al pagar ves el descuento. Nadie cobra por este chat.`;
}

export function groupedPurchaseBrandNote(settings: GroupedPurchaseSettings): string {
  if (!settings.enabled) {
    return "Compras agrupadas: puedes recomendar productos del mismo envío para un solo despacho; hoy el descuento automático está apagado. No inventes montos ni nombres de proveedor.";
  }
  return `Compras agrupadas: recomienda productos del mismo envío. Descuento activo: ${groupedPurchaseDiscountLabel(settings)}. No inventes otro % o valor; no nombres al proveedor ni Dropi.`;
}
