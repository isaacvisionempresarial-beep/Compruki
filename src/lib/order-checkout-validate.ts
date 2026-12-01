/** Validación de checkout y datos de entrega. */
import type { CheckoutInput } from "@/lib/order-checkout-types";
import { normalizePhone } from "@/lib/order-checkout-normalize";
import {
  validateDepartment,
  validateDocument,
  validVariantName,
} from "@/lib/order-checkout-validate-fields";

export { validateDocument, validateDepartment } from "@/lib/order-checkout-validate-fields";
export { validateDelivery } from "@/lib/order-checkout-validate-delivery";

export function validateCheckout(input: CheckoutInput) {
  const name = input.customerName.trim();
  const phone = normalizePhone(input.phone);
  const city = input.city.trim();
  const address = input.address.trim();
  const reference = input.reference.trim();

  if (!/^[0-9a-f-]{36}$/i.test(input.idempotencyKey)) return "No se pudo identificar este intento de pedido. Recarga la página.";
  if (name.length < 3 || name.length > 80) return "Escribe el nombre de quien recibe, entre 3 y 80 caracteres.";
  if (!/^3\d{9}$/.test(phone)) return "Escribe un celular de Colombia, de 10 dígitos y que empiece por 3.";
  const document = validateDocument(input.document);
  if (document.error) return document.error;
  if (city.length < 2 || city.length > 60) return "Escribe la ciudad.";
  const departmentError = validateDepartment(input.department, true);
  if (departmentError) return departmentError;
  if (address.length < 8 || address.length > 160) return "Escribe la dirección donde se entrega el pedido.";
  if (reference.length > 120) return "La referencia es demasiado larga.";
  if (!input.accepted) return "Acepta las condiciones para dejar el pedido pendiente de confirmación.";
  if (input.lines.length === 0) return "El carrito está vacío.";
  if (input.lines.length > 20) return "El pedido tiene demasiados productos.";
  if (input.lines.some((line) => !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 5)) {
    return "Cada producto puede pedirse de 1 a 5 unidades.";
  }
  if (input.lines.some((line) => !validVariantName(line.variant ?? ""))) {
    return "Una talla o un tamaño del carrito no es válido.";
  }
  return null;
}
