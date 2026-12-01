import type { DeliveryDraft } from "@/lib/order-checkout-types";
import { normalizePhone } from "@/lib/order-checkout-normalize";
import { validateDeliveryPlace } from "@/lib/order-checkout-validate-delivery-place";
import { validateDocument } from "@/lib/order-checkout-validate-fields";

export function validateDelivery(input: DeliveryDraft) {
  const customerName = input.customerName.trim();
  const phone = normalizePhone(input.phone);
  if (customerName.length < 3 || customerName.length > 80) return { value: null, error: "Escribe el nombre de quien recibe, entre 3 y 80 caracteres." };
  if (!/^3\d{9}$/.test(phone)) return { value: null, error: "Escribe un celular de Colombia, de 10 dígitos y que empiece por 3." };
  const document = validateDocument(input.document);
  if (document.error || document.value === null) return { value: null, error: document.error };
  const place = validateDeliveryPlace(input);
  if (place.error || place.value === null) return { value: null, error: place.error };
  return {
    value: { customerName, phone, ...place.value, document: document.value } satisfies DeliveryDraft,
    error: null as string | null,
  };
}
