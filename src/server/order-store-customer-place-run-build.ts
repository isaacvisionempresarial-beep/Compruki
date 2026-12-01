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
import { placedOrderHistory } from "@/server/order-store-customer-place-run-build-history";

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
    history: placedOrderHistory(customerName, createdAt, campaignSkus.length > 0),
  };
}
