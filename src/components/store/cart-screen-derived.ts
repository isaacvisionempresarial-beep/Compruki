import type { PublicProduct } from "@/server/catalog-store";
import { variantFits } from "@/lib/catalog";
import type { CartLine } from "@/components/store/cart-state";
import { orderTotal } from "@/lib/store-order";
import { cartBlockedHint } from "@/components/store/cart-screen-hint";
export function cartScreenDerived(products: PublicProduct[], lines: CartLine[]) {
  const rows = lines.map((line) => ({ line, product: products.find((item) => item.sku === line.sku) ?? null }));
  const payable = rows.filter((row) => row.product?.available && variantFits(row.product.variants, row.line.variant));
  const total = orderTotal(payable.map((row) => ({ unitPrice: row.product?.price ?? 0, quantity: row.line.quantity })));
  const sizeGaps = rows.filter(({ line, product }) =>
    Boolean(product?.available && product.variants.length > 0 && product.sizeKind && !variantFits(product.variants, line.variant)));
  const sizeKinds = new Set(sizeGaps.map(({ product }) => product!.sizeKind));
  const canContinue = payable.length === rows.length && payable.length > 0;
  const blockedHint = cartBlockedHint(sizeGaps.length, sizeKinds);
  return { rows, payable, total, canContinue, blockedHint };
}
