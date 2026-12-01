import { validateLineEdits, type LineEdit, type StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { lineMoneyTouched } from "@/server/order-store-panel-lines-save-summary";

export async function checkOrderLineEdits(current: StoreOrder, drafts: LineEdit[], restrictMoney?: boolean) {
  const products = await listProducts();
  const checked = validateLineEdits(current, drafts, (sku) => {
    const product = products.find((item) => item.sku === sku);
    return product ? { variants: product.variants, sizeKind: product.sizeKind } : null;
  });
  if (checked.error || !checked.lines) return { error: checked.error ?? "Revisa las cantidades.", lines: null };
  if (restrictMoney && lineMoneyTouched(current.lines, drafts)) {
    return { error: "Solo el propietario puede cambiar la cantidad o quitar productos.", lines: null };
  }
  return { error: null, lines: checked.lines };
}
