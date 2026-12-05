import type { PublicProduct } from "@/server/catalog-store";
import { variantFits } from "@/lib/catalog";
import type { CartLine } from "@/components/store/cart-state";
import { orderTotal } from "@/lib/store-order";
import { cartBlockedHint } from "@/components/store/cart-screen-hint";
import { countDropiShipments } from "@/lib/dropi-ship-group";
import { sameShipDiscountCop } from "@/lib/grouped-purchase-math";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import { DEFAULT_GROUPED_PURCHASE_SETTINGS } from "@/lib/grouped-purchase-types";

export function cartScreenDerived(
  products: PublicProduct[],
  lines: CartLine[],
  grouped: GroupedPurchaseSettings = DEFAULT_GROUPED_PURCHASE_SETTINGS,
  unitDiscountBySku: Record<string, number> = {},
) {
  const rows = lines.map((line) => ({
    line,
    product: products.find((item) => item.sku === line.sku) ?? null,
  }));
  const payable = rows.filter((row) => row.product?.available && variantFits(row.product.variants, row.line.variant));
  const total = orderTotal(
    payable.map((row) => ({ unitPrice: row.product?.price ?? 0, quantity: row.line.quantity })),
  );
  const sizeGaps = rows.filter(
    ({ line, product }) =>
      Boolean(product?.available && product.variants.length > 0 && product.sizeKind && !variantFits(product.variants, line.variant)),
  );
  const sizeKinds = new Set(sizeGaps.map(({ product }) => product!.sizeKind));
  const canContinue = payable.length === rows.length && payable.length > 0;
  const blockedHint = cartBlockedHint(sizeGaps.length, sizeKinds);
  const shipProducts = payable.map((row) => row.product);
  const shipmentCount = countDropiShipments(shipProducts);
  const sameShipDiscount = sameShipDiscountCop(
    payable.map((row) => ({
      quantity: row.line.quantity,
      product: row.product
        ? {
            sku: row.product.sku,
            dropiShipGroupId: row.product.dropiShipGroupId,
            unitDiscountCop: unitDiscountBySku[row.line.sku] ?? 0,
          }
        : null,
    })),
    grouped,
  );
  return { rows, payable, total, canContinue, blockedHint, shipmentCount, sameShipDiscount };
}
