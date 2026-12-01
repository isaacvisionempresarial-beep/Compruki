import type { CheckoutInput } from "@/lib/order-checkout-types";
import { normalizePhone } from "@/lib/order-checkout-normalize";
import { validateDepartment, validateDocument } from "@/lib/order-checkout-validate-fields";

/** Primer error de llave, nombre, celular, documento, ciudad y departamento; null si todo está bien. */
export function checkoutHeadError(input: CheckoutInput) {
  const name = input.customerName.trim();
  const phone = normalizePhone(input.phone);
  const city = input.city.trim();

  if (!/^[0-9a-f-]{36}$/i.test(input.idempotencyKey)) return "No se pudo identificar este intento de pedido. Recarga la página.";
  if (name.length < 3 || name.length > 80) return "Escribe el nombre de quien recibe, entre 3 y 80 caracteres.";
  if (!/^3\d{9}$/.test(phone)) return "Escribe un celular de Colombia, de 10 dígitos y que empiece por 3.";
  const document = validateDocument(input.document);
  if (document.error) return document.error;
  if (city.length < 2 || city.length > 60) return "Escribe la ciudad.";
  return validateDepartment(input.department, true);
}
