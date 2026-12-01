import { sizeChoiceLabel, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { needsCatalogCost } from "@/lib/order-costs";
import { canEditLines, needsDepartment } from "@/lib/order-edit-gates";
import type { SizeGuide } from "@/lib/order-size-gaps";
import { readyToConfirm } from "@/lib/order-size-gaps";
import { variantFits } from "@/lib/catalog";

type SizeOrder = {
  status: OrderStatus;
  lines: Array<{
    sku: string;
    title: string;
    variant?: string;
    sizeKind?: SizeKind;
    unitCost?: number;
    unitShipping?: number;
    unitCommissions?: number;
  }>;
  department?: string;
};

export function pendingSizeHolds(orders: Array<{ status: OrderStatus; lines: SizeOrder["lines"] }>, guides: SizeGuide[]) {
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

export function lineName(line: { title: string; variant?: string; sizeKind?: SizeKind }) {
  const choice = sizeChoiceLabel(line.sizeKind, line.variant ?? "");
  return choice ? `${line.title} · ${choice}` : line.title;
}

export function confirmQueueNote(order: SizeOrder, guides: SizeGuide[]) {
  if (!readyToConfirm(order, guides)) return "";
  const gaps: string[] = [];
  if (needsDepartment(order)) gaps.push("el departamento");
  if (needsCatalogCost(order)) gaps.push("el costo");
  if (gaps.length === 0) return "Se puede confirmar desde la ficha. El total guardado no cambia.";
  if (gaps.length === 1) return `Se puede confirmar. Falta ${gaps[0]}. El total guardado no cambia.`;
  return `Se puede confirmar. Faltan ${gaps.join(" y ")}. El total guardado no cambia.`;
}