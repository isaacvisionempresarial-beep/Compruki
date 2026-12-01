import type { CheckoutInput } from "@/lib/order-checkout-types";
import { validVariantName } from "@/lib/order-checkout-validate-fields";

/** Últimas validaciones del checkout: dirección, referencia, condiciones y líneas del carrito. */
export function checkoutTailError(input: CheckoutInput) {
  const address = input.address.trim();
  const reference = input.reference.trim();
  if (address.length < 8 || address.length > 160) return "Escribe la dirección donde se entrega el pedido.";
  if (reference.length > 120) return "La referencia es demasiado larga.";
  if (!input.accepted) return "Acepta las condiciones para dejar el pedido pendiente de confirmación.";
  if (input.lines.length === 0) return "El carrito está vacío.";
  if (input.lines.length > 20) return "El pedido tiene demasiados productos.";
  if (input.lines.some((line) => !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 5)) return "Cada producto puede pedirse de 1 a 5 unidades.";
  if (input.lines.some((line) => !validVariantName(line.variant ?? ""))) return "Una talla o un tamaño del carrito no es válido.";
  return null;
}
