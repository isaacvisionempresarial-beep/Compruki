/** Textos copiables de pedido (Dropi, entrega, despacho). */
import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/order-size";

export type CopyLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: import("@/lib/catalog").SizeKind;
};

export type CopyOrder = {
  number: string;
  customerName: string;
  phone: string;
  document?: string;
  department?: string;
  city: string;
  address: string;
  reference: string;
  lines: CopyLine[];
  total: number;
  providerRef?: string;
  status?: OrderStatus;
};

export function dropiHandoffText(order: CopyOrder) {
  const products = order.lines.map(
    (line) => `${line.quantity} x ${lineName(line)} (${line.sku}) ${formatCop(line.unitPrice * line.quantity)}`,
  );
  return [
    `Pedido ${order.number}`,
    `Quien recibe: ${order.customerName}`,
    `Celular: ${order.phone}`,
    order.document ? `Cédula: ${order.document}` : "",
    order.department?.trim() ? `Departamento: ${order.department.trim()}` : "",
    `Ciudad: ${order.city}`,
    `Dirección: ${order.address}`,
    order.reference.trim() ? `Referencia: ${order.reference.trim()}` : "",
    "Pago: contra entrega. Nadie cobra al copiar este texto.",
    "Productos:",
    ...products,
    `Total guardado: ${formatCop(order.total)}`,
    "El envío no está incluido y se confirma aparte.",
    order.providerRef ? `Número ya anotado en Dropi: ${order.providerRef}` : "",
    "Este texto no crea el pedido en Dropi ni cambia el total guardado.",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Vista previa de entrega para el comprador. Sin nombres de plataformas de envío. */
export function customerDeliveryPreviewText(order: CopyOrder) {
  const products = order.lines.map(
    (line) => `${line.quantity} x ${lineName(line)} (${line.sku}) ${formatCop(line.unitPrice * line.quantity)}`,
  );
  return [
    `Pedido ${order.number}`,
    `Quien recibe: ${order.customerName}`,
    `Celular: ${order.phone}`,
    order.document ? `Cédula: ${order.document}` : "",
    order.department?.trim() ? `Departamento: ${order.department.trim()}` : "",
    `Ciudad: ${order.city}`,
    `Dirección: ${order.address}`,
    order.reference.trim() ? `Referencia: ${order.reference.trim()}` : "",
    "Pago: contra entrega. Nadie cobra al ver este texto.",
    "Productos:",
    ...products,
    `Total guardado: ${formatCop(order.total)}`,
    "El envío no está incluido y se acuerda aparte. Sin guía ni fecha prometida.",
    order.providerRef ? `Número de seguimiento anotado: ${order.providerRef}` : "",
    "Esto no cobra ni cambia el total guardado.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function orderTotal(lines: Array<Pick<CopyLine, "unitPrice" | "quantity">>) {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

const DISPATCH_SHEET: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte"];

export function dispatchSheetOrders<T extends { status: OrderStatus; number: string }>(orders: T[]) {
  return orders
    .filter((order) => DISPATCH_SHEET.includes(order.status))
    .sort((left, right) => right.number.localeCompare(left.number, "es"));
}

export function dispatchSheetText(orders: Array<CopyOrder & { status: OrderStatus }>) {
  const rows = dispatchSheetOrders(orders);
  if (rows.length === 0) return "";
  return rows.map((order) => dropiHandoffText(order)).join("\n\n---\n\n");
}
