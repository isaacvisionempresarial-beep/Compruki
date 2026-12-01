import type { DeliveryDraft } from "@/lib/order-checkout-types";
import { validateDepartment } from "@/lib/order-checkout-validate-fields";

export function validateDeliveryPlace(input: DeliveryDraft) {
  const city = input.city.trim();
  const address = input.address.trim();
  const reference = input.reference.trim();
  if (city.length < 2 || city.length > 60) return { value: null, error: "Escribe la ciudad." };
  const departmentError = validateDepartment(input.department, false);
  if (departmentError) return { value: null, error: departmentError };
  if (address.length < 8 || address.length > 160) return { value: null, error: "Escribe la dirección donde se entrega el pedido." };
  if (reference.length > 120) return { value: null, error: "La referencia es demasiado larga." };
  return { value: { city, department: input.department.trim().replace(/\s+/g, " "), address, reference }, error: null as string | null };
}
