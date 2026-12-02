import { randomUUID } from "node:crypto";
import { normalizePhone, validateDocument, type CheckoutInput } from "@/lib/store-order";
export function placedOrderBase(checkout: CheckoutInput, orderId: string, number: string, createdAt: string, customerName: string) {
  const document = validateDocument(checkout.document).value;
  return {
    id: orderId, number, idempotencyKey: checkout.idempotencyKey, viewToken: randomUUID(),
    status: "pendiente_confirmacion" as const, collected: false, createdAt, customerName, phone: normalizePhone(checkout.phone),
    ...(document ? { document } : {}),
    city: checkout.city.trim(), department: checkout.department.trim().replace(/\s+/g, " "), address: checkout.address.trim(), reference: checkout.reference.trim(),
  };
}
