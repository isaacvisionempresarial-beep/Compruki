import { variantFits } from "@/lib/catalog";
import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
export function findDraftLineIndex(lines: EditableLine[], draft: LineEdit, used: Set<number>) { const variant = draft.variant.trim(); return lines.findIndex((line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant); }
export function sizeChoiceError(product: SizeCatalog | null, nextVariant: string) { if (!product?.sizeKind || product.variants.length === 0 || variantFits(product.variants, nextVariant)) return null; return product.sizeKind === "tamano" ? "Elige el tamaño antes de guardar." : "Elige la talla antes de guardar."; }
