import { confirmSizeError, needsCustomerReason, prepareDropiError, resolveIncidenceError, validateCustomerReason, type OrderAction, type StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";

export async function validateOrderUpdate(current: StoreOrder, action: OrderAction, rawReason: string) {
  const actionError = action === "preparar" ? prepareDropiError(current)
    : action === "resolver" ? resolveIncidenceError(current)
    : action === "confirmar" ? confirmSizeError(current, (await listProducts()).map((product) => ({ sku: product.sku, variants: product.variants, sizeKind: product.sizeKind ?? null })))
    : null;
  if (actionError) return { error: actionError as string, customerReason: undefined };
  let customerReason: string | undefined;
  if (needsCustomerReason(action)) {
    const checked = validateCustomerReason(rawReason);
    if (checked.error || !checked.value) return { error: checked.error ?? "Escribe el motivo para el cliente.", customerReason: undefined };
    customerReason = checked.value;
  }
  return { error: null as string | null, customerReason };
}
