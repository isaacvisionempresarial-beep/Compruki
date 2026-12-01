/** Validación de checkout y datos de entrega. */
import { validSizeName } from "@/lib/catalog";
import type { CheckoutInput, DeliveryDraft } from "@/lib/order-checkout-types";
import { normalizePhone } from "@/lib/order-checkout-normalize";

export function validateDocument(raw: string) {
  const value = raw.trim();
  if (!value) return { value: "", error: null as string | null };
  if (!/^\d{6,10}$/.test(value)) {
    return { value: null, error: "La cédula son entre 6 y 10 dígitos, sin puntos." };
  }
  return { value, error: null };
}

export function validateDepartment(raw: string, required: boolean) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return required ? "Escribe el departamento." : null;
  if (value.length < 2 || value.length > 40) return "El departamento tiene entre 2 y 40 caracteres.";
  return null;
}

function validVariantName(variant: string) {
  const name = variant.trim();
  if (!name) return true;
  return validSizeName(name);
}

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

export function validateDelivery(input: DeliveryDraft) {
  const customerName = input.customerName.trim();
  const phone = normalizePhone(input.phone);
  const city = input.city.trim();
  const address = input.address.trim();
  const reference = input.reference.trim();
  if (customerName.length < 3 || customerName.length > 80) {
    return { value: null, error: "Escribe el nombre de quien recibe, entre 3 y 80 caracteres." };
  }
  if (!/^3\d{9}$/.test(phone)) {
    return { value: null, error: "Escribe un celular de Colombia, de 10 dígitos y que empiece por 3." };
  }
  const document = validateDocument(input.document);
  if (document.error || document.value === null) return { value: null, error: document.error };
  if (city.length < 2 || city.length > 60) return { value: null, error: "Escribe la ciudad." };
  const departmentError = validateDepartment(input.department, false);
  if (departmentError) return { value: null, error: departmentError };
  if (address.length < 8 || address.length > 160) {
    return { value: null, error: "Escribe la dirección donde se entrega el pedido." };
  }
  if (reference.length > 120) return { value: null, error: "La referencia es demasiado larga." };
  return {
    value: {
      customerName,
      phone,
      city,
      department: input.department.trim().replace(/\s+/g, " "),
      address,
      reference,
      document: document.value,
    } satisfies DeliveryDraft,
    error: null as string | null,
  };
}