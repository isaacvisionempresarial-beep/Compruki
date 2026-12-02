import { campaignSkusInOrder } from "@/lib/campaign";
import { bogotaNow } from "@/lib/catalog";
import { orderTotal, type CheckoutInput, type StoreOrder } from "@/lib/store-order";
import { placedOrderBase } from "@/server/order-store-customer-place-run-build-base";
import { placedOrderHistory } from "@/server/order-store-customer-place-run-build-history";
export function buildPlacedStoreOrder({ checkout, orderId, number, lines, customer }: { checkout: CheckoutInput; orderId: string; number: string; lines: StoreOrder["lines"]; customer: { userId: string; email: string } }): StoreOrder {
  const createdAt = bogotaNow(), customerName = checkout.customerName.trim(), campaignSkus = campaignSkusInOrder(lines, checkout.campaignSkus ?? []);
  return {
    ...placedOrderBase(checkout, orderId, number, createdAt, customerName),
    lines, total: orderTotal(lines), payment: "contra_entrega", customerUserId: customer.userId,
    ...(customer.email ? { customerEmail: customer.email } : {}), ...(campaignSkus.length > 0 ? { campaignEntry: true } : {}),
    history: placedOrderHistory(customerName, createdAt, campaignSkus.length > 0),
  };
}
