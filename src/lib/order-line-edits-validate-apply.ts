import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
import { findDraftLineIndex, sizeChoiceError } from "@/lib/order-line-edits-validate-match";

/** Aplica un borrador a su línea del pedido: devuelve la línea editada o el error. */
export function applyLineDraft(lines: EditableLine[], draft: LineEdit, used: Set<number>, findProduct: (sku: string) => SizeCatalog | null) {
  if (!Number.isInteger(draft.quantity) || draft.quantity < 1 || draft.quantity > 5) return { error: "Cada producto puede pedirse de 1 a 5 unidades." };

  const variant = draft.variant.trim();
  const nextVariant = (draft.nextVariant ?? draft.variant).trim();
  const index = findDraftLineIndex(lines, draft, used);
  if (index < 0) return { error: "Un producto del pedido ya no coincide." };
  used.add(index);
  const current = lines[index];
  const product = findProduct(current.sku);
  const sizeError = sizeChoiceError(product, nextVariant);
  if (sizeError) return { error: sizeError };
  if (nextVariant === variant) return { line: { ...current, quantity: draft.quantity } };
  if (!product?.sizeKind || product.variants.length === 0) return { error: "Ese producto no tiene tallas ni tamaños." };

  return { line: { ...current, quantity: draft.quantity, variant: nextVariant, sizeKind: product.sizeKind } };
}
