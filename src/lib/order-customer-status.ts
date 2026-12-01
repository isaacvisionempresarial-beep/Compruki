/** Notas de estado y progreso para el comprador. */
import type { OrderStatus } from "@/lib/demo-data";
import { cancelledByCustomer } from "@/lib/order-flags";
import { customerStatusNote } from "@/lib/order-customer-status-note";

export { customerStatusNote } from "@/lib/order-customer-status-note";
export { customerProgressNote } from "@/lib/order-customer-status-progress";

export function customerMessage(order: {
  number: string;
  customerName: string;
  status: OrderStatus;
  collected: boolean;
  customerReason?: string;
  history?: Array<{ summary: string }>;
}) {
  const first = order.customerName.trim().split(/\s+/)[0] ?? "";
  const hello = first.length >= 2 ? `Hola ${first}.` : "Hola.";
  return `${hello} Tu pedido ${order.number}: ${customerStatusNote(order.status, order.customerReason ?? "", cancelledByCustomer(order), order.collected)}`;
}
