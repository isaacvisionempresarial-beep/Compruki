/** Enlaces y mapeo a vista pública del comprador. */
import type { OrderStatus } from "@/lib/demo-data";
import { cancelledByCustomer } from "@/lib/order-flags";
import type { CustomerOrder, CustomerOrderLine } from "@/lib/order-customer-types";

export function whatsAppHref(phone: string, text: string) {
  if (!/^3\d{9}$/.test(phone)) return null;
  return `https://wa.me/57${phone}?text=${encodeURIComponent(text)}`;
}

/** Texto manual wa.me del comprador hacia la tienda (Compruki no envía). */
export function orderWhatsAppText(orderNumber: string, storeName: string) {
  const name = storeName.trim() || "la tienda";
  return `Hola. Escribo por mi pedido ${orderNumber} en ${name}.`;
}

export function toCustomerOrder(order: {
  id: string;
  number: string;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  phone: string;
  document?: string;
  city: string;
  department?: string;
  address: string;
  reference: string;
  customerReason?: string;
  buyerNote?: string;
  collected: boolean;
  history?: Array<{ summary: string }>;
  lines: CustomerOrderLine[];
  total: number;
  payment: "contra_entrega";
}): CustomerOrder {
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    createdAt: order.createdAt,
    customerName: order.customerName,
    phone: order.phone,
    document: order.document ?? "",
    city: order.city,
    department: order.department?.trim() ?? "",
    address: order.address,
    reference: order.reference,
    customerReason: order.customerReason?.trim() ?? "",
    buyerNote: order.buyerNote?.trim() ?? "",
    cancelledByCustomer: cancelledByCustomer(order),
    collected: order.collected,
    lines: order.lines.map((line) => ({
      sku: line.sku,
      title: line.title,
      unitPrice: line.unitPrice,
      quantity: line.quantity,
      variant: line.variant,
      ...(line.sizeKind ? { sizeKind: line.sizeKind } : {}),
    })),
    total: order.total,
    payment: order.payment,
  };
}