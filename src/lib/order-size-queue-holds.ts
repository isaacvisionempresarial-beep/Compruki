import type { SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import type { SizeGuide } from "@/lib/order-size-gaps";
import { canEditLines } from "@/lib/order-edit-gates";
import { variantFits } from "@/lib/catalog";

type SizeLine = {
  sku: string;
  title: string;
  variant?: string;
  sizeKind?: SizeKind;
};

export function pendingSizeHolds(
  orders: Array<{ status: OrderStatus; lines: SizeLine[] }>,
  guides: SizeGuide[],
) {
  const counts = new Map<string, { orders: number; kind: SizeKind }>();
  for (const order of orders) {
    if (!canEditLines(order)) continue;
    const seen = new Set<string>();
    for (const line of order.lines) {
      const guide = guides.find((item) => item.sku === line.sku);
      if (!guide?.sizeKind || guide.variants.length === 0 || seen.has(line.sku)) continue;
      if (variantFits(guide.variants, line.variant ?? "")) continue;
      seen.add(line.sku);
      const current = counts.get(line.sku) ?? { orders: 0, kind: guide.sizeKind };
      current.orders += 1;
      counts.set(line.sku, current);
    }
  }
  return counts;
}

export function pendingSizeHoldPhrase(count: number, kind: SizeKind, place: "ficha" | "resultado" = "resultado") {
  const noun = kind === "tamano" ? "el tamaño" : "la talla";
  const lead =
    count === 1
      ? `1 pedido pendiente no se confirma: falta ${noun}.`
      : `${count} pedidos pendientes no se confirman: falta ${noun}.`;
  const tail = place === "ficha" ? "Hasta anotarlo no entra en Rentabilidad." : "Queda fuera de estas cifras.";
  return `${lead} ${tail}`;
}
