/** Talla/tamaño pendiente y bloqueo de confirmación. */
import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { canEditLines } from "@/lib/order-edit-gates";

export type SizeGuide = {
  sku: string;
  variants: string[];
  sizeKind: SizeKind | null;
};

type SizeLine = {
  sku: string;
  title: string;
  variant?: string;
  sizeKind?: SizeKind;
};

type SizeOrder = {
  status: OrderStatus;
  lines: SizeLine[];
};

function sizeGaps(order: Pick<SizeOrder, "lines">, guides: SizeGuide[]) {
  return order.lines.flatMap((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!guide?.sizeKind || guide.variants.length === 0) return [];
    if (variantFits(guide.variants, line.variant ?? "")) return [];
    return [{ kind: guide.sizeKind, title: line.title, chosen: (line.variant ?? "").trim() }];
  });
}

export function needsSize(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) {
  return canEditLines(order) && sizeGaps(order, guides).length > 0;
}

export function readyToConfirm(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) {
  return order.status === "pendiente_confirmacion" && !needsSize(order, guides);
}

export function sizeGapsForOrder(order: Pick<SizeOrder, "lines">, guides: SizeGuide[]) {
  return sizeGaps(order, guides);
}