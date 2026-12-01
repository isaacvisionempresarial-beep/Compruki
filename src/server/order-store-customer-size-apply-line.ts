import { variantFits } from "@/lib/catalog";
import type { OrderLine, StoreOrder } from "@/lib/store-order";
import type { SizeDraft, SizeProduct } from "@/server/order-store-customer-size-apply-types";

export function applyOneCustomerSizeDraft(
  current: StoreOrder,
  draft: SizeDraft,
  products: SizeProduct[],
  used: Set<number>,
):
  | { error: string; order: StoreOrder }
  | { line: OrderLine; change?: { line: OrderLine; hadChoice: boolean } } {
  const variant = draft.variant.trim();
  const index = current.lines.findIndex(
    (line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant,
  );
  if (index < 0) return { error: "Un producto del pedido ya no coincide.", order: current };
  used.add(index);
  const line = current.lines[index];
  const product = products.find((item) => item.sku === line.sku);
  const next = draft.nextVariant.trim();
  if (!product?.sizeKind || product.variants.length === 0) {
    if (next !== (line.variant ?? "")) {
      return { error: "Ese producto no tiene tallas ni tamaños.", order: current };
    }
    return { line };
  }
  if (!variantFits(product.variants, next)) {
    return {
      error: product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.",
      order: current,
    };
  }
  const updated: OrderLine = { ...line, variant: next, sizeKind: product.sizeKind };
  const hadChoice = variantFits(product.variants, line.variant ?? "");
  if (!hadChoice || (line.variant ?? "") !== next || line.sizeKind !== product.sizeKind) {
    return { line: updated, change: { line: updated, hadChoice } };
  }
  return { line: updated };
}
