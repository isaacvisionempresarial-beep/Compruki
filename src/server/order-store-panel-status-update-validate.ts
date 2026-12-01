import {
  confirmSizeError,
  needsCustomerReason,
  prepareDropiError,
  resolveIncidenceError,
  validateCustomerReason,
  type OrderAction,
  type StoreOrder,
} from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";

export async function validateOrderUpdate(current: StoreOrder, action: OrderAction, rawReason: string) {
  if (action === "preparar") {
    const dropiError = prepareDropiError(current);
    if (dropiError) return { error: dropiError as string, customerReason: undefined };
  }

  if (action === "resolver") {
    const reasonError = resolveIncidenceError(current);
    if (reasonError) return { error: reasonError, customerReason: undefined };
  }

  if (action === "confirmar") {
    const sizeError = confirmSizeError(
      current,
      (await listProducts()).map((product) => ({
        sku: product.sku,
        variants: product.variants,
        sizeKind: product.sizeKind ?? null,
      })),
    );
    if (sizeError) return { error: sizeError, customerReason: undefined };
  }

  let customerReason: string | undefined;
  if (needsCustomerReason(action)) {
    const checked = validateCustomerReason(rawReason);
    if (checked.error || !checked.value) {
      return { error: checked.error ?? "Escribe el motivo para el cliente.", customerReason: undefined };
    }
    customerReason = checked.value;
  }

  return { error: null as string | null, customerReason };
}
