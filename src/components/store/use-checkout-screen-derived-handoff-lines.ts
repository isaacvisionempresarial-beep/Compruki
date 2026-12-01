import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";

export function checkoutHandoffLines(
  payable: Array<{ line: CartLine; product: PublicProduct | null }>,
) {
  return payable.map(({ line, product }) => ({
    sku: line.sku,
    title: product?.title ?? line.sku,
    variant: line.variant,
    sizeKind: line.sizeKind ?? product?.sizeKind ?? undefined,
    unitPrice: product?.price ?? 0,
    quantity: line.quantity,
  }));
}
