import { variantFits } from "@/lib/catalog";
import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";

/** Índice de la línea del pedido que corresponde al borrador (sin repetir líneas ya usadas). */
export function findDraftLineIndex(lines: EditableLine[], draft: LineEdit, used: Set<number>) {
  const variant = draft.variant.trim();
  return lines.findIndex(
    (line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant,
  );
}

/** Mensaje si el producto exige talla/tamaño y la variante elegida no encaja. */
export function sizeChoiceError(product: SizeCatalog | null, nextVariant: string) {
  if (!product?.sizeKind || product.variants.length === 0 || variantFits(product.variants, nextVariant)) return null;
  return product.sizeKind === "tamano" ? "Elige el tamaño antes de guardar." : "Elige la talla antes de guardar.";
}
