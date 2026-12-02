/** Talla/tamaño pendiente y bloqueo de confirmación. */
import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { canEditLines } from "@/lib/order-edit-gates";
export type SizeGuide = { sku: string; variants: string[]; sizeKind: SizeKind | null };
type SizeOrder = { status: OrderStatus; lines: Array<{ sku: string; title: string; variant?: string; sizeKind?: SizeKind }> };
export function sizeGapsForOrder(order: Pick<SizeOrder, "lines">, guides: SizeGuide[]) {
  return order.lines.flatMap((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    return guide?.sizeKind && guide.variants.length > 0 && !variantFits(guide.variants, line.variant ?? "") ? [{ kind: guide.sizeKind, title: line.title, chosen: (line.variant ?? "").trim() }] : [];
  });
}
export function needsSize(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) { return canEditLines(order) && sizeGapsForOrder(order, guides).length > 0; }
export function readyToConfirm(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) { return order.status === "pendiente_confirmacion" && !needsSize(order, guides); }
