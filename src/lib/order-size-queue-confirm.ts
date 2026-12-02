import { needsCatalogCost } from "@/lib/order-costs";
import { needsDepartment } from "@/lib/order-edit-gates";
import { readyToConfirm, type SizeGuide } from "@/lib/order-size-gaps";
import type { SizeOrder } from "@/lib/order-size-queue-types";

export function confirmQueueNote(order: SizeOrder, guides: SizeGuide[]) {
  if (!readyToConfirm(order, guides)) return "";
  const gaps: string[] = [];
  if (needsDepartment(order)) gaps.push("el departamento");
  if (needsCatalogCost(order)) gaps.push("el costo");
  if (gaps.length === 0) return "Se puede confirmar desde la ficha. El total guardado no cambia.";
  if (gaps.length === 1) return `Se puede confirmar. Falta ${gaps[0]}. El total guardado no cambia.`;
  return `Se puede confirmar. Faltan ${gaps.join(" y ")}. El total guardado no cambia.`;
}
