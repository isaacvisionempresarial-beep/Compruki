import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { variantFits } from "@/lib/catalog";

export function cartItemPayable(product: PublicProduct | null, line: CartLine) {
  const payableLine = Boolean(product?.available && variantFits(product.variants, line.variant));
  const unit = payableLine && product ? product.price : null;
  const lineTotal = unit === null ? null : unit * line.quantity;
  return { payableLine, unit, lineTotal };
}
