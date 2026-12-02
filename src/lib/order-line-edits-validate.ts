/** Validación de líneas y notas al editar pedidos. */
import type { OrderStatus } from "@/lib/demo-data";
import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
import { applyLineDrafts } from "@/lib/order-line-edits-validate-drafts";
import { lineEditsGuard } from "@/lib/order-line-edits-validate-guard";
export { validateInternalNote, validateProviderRef } from "@/lib/order-line-edits-validate-notes";
export function validateLineEdits(order: { status: OrderStatus; lines: EditableLine[] }, drafts: LineEdit[], findProduct: (sku: string) => SizeCatalog | null = () => null) {
  return lineEditsGuard(order, drafts) ?? applyLineDrafts(order.lines, drafts, findProduct);
}
