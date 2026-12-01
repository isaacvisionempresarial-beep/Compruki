import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/order-size";
import type { CopyOrder } from "@/lib/order-copy-types";

export function handoffProductLines(order: CopyOrder) {
  return order.lines.map(
    (line) => `${line.quantity} x ${lineName(line)} (${line.sku}) ${formatCop(line.unitPrice * line.quantity)}`,
  );
}

export function handoffAddressLines(order: CopyOrder) {
  return [
    `Pedido ${order.number}`,
    `Quien recibe: ${order.customerName}`,
    `Celular: ${order.phone}`,
    order.document ? `Cédula: ${order.document}` : "",
    order.department?.trim() ? `Departamento: ${order.department.trim()}` : "",
    `Ciudad: ${order.city}`,
    `Dirección: ${order.address}`,
    order.reference.trim() ? `Referencia: ${order.reference.trim()}` : "",
  ];
}
