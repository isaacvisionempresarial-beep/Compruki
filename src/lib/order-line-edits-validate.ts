/** Validación de líneas y notas al editar pedidos. */
import type { OrderStatus } from "@/lib/demo-data";
import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
import { applyLineDraft } from "@/lib/order-line-edits-validate-apply";
import { lineEditsGuard } from "@/lib/order-line-edits-validate-guard";
import { rejectDuplicateLineVariants } from "@/lib/order-line-edits-validate-dupes";

export { validateInternalNote, validateProviderRef } from "@/lib/order-line-edits-validate-notes";

export function validateLineEdits(order: { status: OrderStatus; lines: EditableLine[] }, drafts: LineEdit[], findProduct: (sku: string) => SizeCatalog | null = () => null) {
  const guard = lineEditsGuard(order, drafts);
  if (guard) return guard;

  const used = new Set<number>();
  const lines: EditableLine[] = [];
  for (const draft of drafts) {
    const result = applyLineDraft(order.lines, draft, used, findProduct);
    if (!result.line) return { lines: null, error: result.error };
    lines.push(result.line);
  }
  return rejectDuplicateLineVariants(lines);
}
