import { randomUUID } from "node:crypto";
import { campaignSkusInOrder } from "@/lib/campaign";
import { bogotaNow } from "@/lib/catalog";
import {
  normalizePhone,
  orderTotal,
  validateDocument,
  type CheckoutInput,
  type StoreOrder,
} from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";

export function buildPlacedStoreOrder(input: {
  checkout: CheckoutInput;
  orderId: string;
  number: string;
  lines: StoreOrder["lines"];
  customer: { userId: string; email: string };
}): StoreOrder {
  const { checkout, orderId, number, lines, customer } = input;
  const createdAt = bogotaNow();
  const customerName = checkout.customerName.trim();
  const campaignSkus = campaignSkusInOrder(lines, checkout.campaignSkus ?? []);
  const document = validateDocument(checkout.document).value;
  return {
    id: orderId,
    number,
    idempotencyKey: checkout.idempotencyKey,
    viewToken: randomUUID(),
    status: "pendiente_confirmacion",
    collected: false,
    createdAt,
    customerName,
    phone: normalizePhone(checkout.phone),
    ...(document ? { document } : {}),
    city: checkout.city.trim(),
    department: checkout.department.trim().replace(/\s+/g, " "),
    address: checkout.address.trim(),
    reference: checkout.reference.trim(),
    lines,
    total: orderTotal(lines),
    payment: "contra_entrega",
    customerUserId: customer.userId,
    ...(customer.email ? { customerEmail: customer.email } : {}),
    ...(campaignSkus.length > 0 ? { campaignEntry: true } : {}),
    history: [
      {
        id: newHistoryEventId(),
        at: createdAt,
        actorName: customerName,
        summary:
          campaignSkus.length > 0
            ? "Dejó el pedido con su cuenta, pendiente de confirmación. Entró por el enlace de campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento. Nadie cobró aquí."
            : "Dejó el pedido con su cuenta, pendiente de confirmación. El total guardado es el precio publicado de ese momento. Nadie cobró aquí.",
      },
    ],
  };
}