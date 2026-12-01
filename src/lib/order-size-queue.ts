import { sizeChoiceLabel, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { needsCatalogCost } from "@/lib/order-costs";
import { needsDepartment } from "@/lib/order-edit-gates";
import type { SizeGuide } from "@/lib/order-size-gaps";
import { readyToConfirm } from "@/lib/order-size-gaps";

export { pendingSizeHoldPhrase, pendingSizeHolds } from "@/lib/order-size-queue-holds";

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
