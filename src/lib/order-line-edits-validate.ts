/** Validación de líneas y notas al editar pedidos. */
import type { OrderStatus } from "@/lib/demo-data";
import { canEditLines } from "@/lib/order-edit-gates";
import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
import { findDraftLineIndex, sizeChoiceError } from "@/lib/order-line-edits-validate-match";
import { rejectDuplicateLineVariants } from "@/lib/order-line-edits-validate-dupes";

export { validateInternalNote, validateProviderRef } from "@/lib/order-line-edits-validate-notes";

export function validateLineEdits(
  order: { status: OrderStatus; lines: EditableLine[] },
  drafts: LineEdit[],
  findProduct: (sku: string) => SizeCatalog | null = () => null,
) {
  if (!canEditLines(order)) return { lines: null, error: "Las cantidades solo se corrigen mientras el pedido está pendiente de confirmación." };

  if (drafts.length === 0) return { lines: null, error: "Para anular el pedido usa Cancelar." };
  if (drafts.length > order.lines.length) return { lines: null, error: "No se pueden agregar productos desde aquí." };

  const used = new Set<number>();
  const lines: EditableLine[] = [];
  for (const draft of drafts) {
    if (!Number.isInteger(draft.quantity) || draft.quantity < 1 || draft.quantity > 5) return { lines: null, error: "Cada producto puede pedirse de 1 a 5 unidades." };

    const variant = draft.variant.trim();
    const nextVariant = (draft.nextVariant ?? draft.variant).trim();
    const index = findDraftLineIndex(order.lines, draft, used);
    if (index < 0) return { lines: null, error: "Un producto del pedido ya no coincide." };
    used.add(index);
    const current = order.lines[index];
    const product = findProduct(current.sku);
    const sizeError = sizeChoiceError(product, nextVariant);
    if (sizeError) return { lines: null, error: sizeError };
    if (nextVariant === variant) {
      lines.push({ ...current, quantity: draft.quantity });
      continue;
    }
    if (!product?.sizeKind || product.variants.length === 0) return { lines: null, error: "Ese producto no tiene tallas ni tamaños." };

    lines.push({ ...current, quantity: draft.quantity, variant: nextVariant, sizeKind: product.sizeKind });
  }
  return rejectDuplicateLineVariants(lines);
}
