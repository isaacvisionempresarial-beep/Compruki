import type { DeliveryDraft } from "@/lib/order-checkout-types";
import { normalizePhone } from "@/lib/order-checkout-normalize";
import { validateDepartment, validateDocument } from "@/lib/order-checkout-validate-fields";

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
