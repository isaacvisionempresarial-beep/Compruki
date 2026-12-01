import { variantFits } from "@/lib/catalog";
import type { OrderLine, StoreOrder } from "@/lib/store-order";
import { buildCustomerSizeApplyResult } from "@/server/order-store-customer-size-apply-result";

type SizeDraft = { sku: string; variant: string; nextVariant: string };
type SizeProduct = {
  sku: string;
  sizeKind?: "talla" | "tamano" | null;
  variants: string[];
};

export function applyCustomerSizeDrafts(
  current: StoreOrder,
  drafts: SizeDraft[],
  products: SizeProduct[],
): { error: string | null; order: StoreOrder; saved: boolean; lines?: OrderLine[] } {
  const used = new Set<number>();
  const lines: OrderLine[] = [];
  const changes: Array<{ line: OrderLine; hadChoice: boolean }> = [];

  for (const draft of drafts) {
    const variant = draft.variant.trim();
    const index = current.lines.findIndex(
      (line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant,
    );
    if (index < 0) return { error: "Un producto del pedido ya no coincide.", order: current, saved: false };
    used.add(index);
    const line = current.lines[index];
    const product = products.find((item) => item.sku === line.sku);
    const next = draft.nextVariant.trim();
    if (!product?.sizeKind || product.variants.length === 0) {
      if (next !== (line.variant ?? "")) {
        return { error: "Ese producto no tiene tallas ni tamaños.", order: current, saved: false };
      }
      lines.push(line);
      continue;
    }
    if (!variantFits(product.variants, next)) {
      return {
        error: product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.",
        order: current,
        saved: false,
      };
    }
    const updated: OrderLine = { ...line, variant: next, sizeKind: product.sizeKind };
    const hadChoice = variantFits(product.variants, line.variant ?? "");
    if (!hadChoice || (line.variant ?? "") !== next || line.sizeKind !== product.sizeKind) {
      changes.push({ line: updated, hadChoice });
    }
    lines.push(updated);
  }

  return buildCustomerSizeApplyResult(current, lines, changes);
}
