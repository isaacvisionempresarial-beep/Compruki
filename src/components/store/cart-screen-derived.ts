import type { PublicProduct } from "@/server/catalog-store";
import { variantFits } from "@/lib/catalog";
import type { CartLine } from "@/components/store/cart-state";
import { orderTotal } from "@/lib/store-order";

export function cartScreenDerived(products: PublicProduct[], lines: CartLine[]) {
  const rows = lines.map((line) => {
    const product = products.find((item) => item.sku === line.sku) ?? null;
    return { line, product };
  });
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
  const blockedHint =
    sizeGaps.length > 0
      ? sizeKinds.size === 1 && sizeKinds.has("tamano")
        ? "Elige el tamaño para continuar. No cambia el precio ni registra pedido."
        : sizeKinds.size === 1 && sizeKinds.has("talla")
          ? "Elige la talla para continuar. No cambia el precio ni registra pedido."
          : "Elige la talla o el tamaño para continuar. No cambia el precio ni registra pedido."
      : "Quita lo que ya no se puede pedir para continuar. No entra en el total al recibir ni registra pedido.";

  return { rows, payable, total, canContinue, blockedHint };
}
