import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
export function orderReadingBullets(order: StoreOrder): string[] {
  const status = STATUS_LABEL[order.status] ?? order.status, n = order.lines.length;
  const bullets = [`${order.number}: estado ${status}${order.collected ? " · cobro marcado" : ""}. Lectura: no cambia el pedido ni cobra.`, `Total guardado ${formatCop(order.total)} · ${n} línea${n === 1 ? "" : "s"} · ${order.city}${order.department ? ` (${order.department})` : ""}.`];
  if (order.providerRef?.trim()) bullets.push(`Hay número de sincronización anotado. Anotarlo no crea el pedido en el proveedor.`);
  else if (order.status !== "pendiente_confirmacion" && order.status !== "cancelado") bullets.push(`Sin número de sincronización anotado. La sync manual no cambia el total guardado.`);
  const missingCost = order.lines.filter((line) => typeof line.unitCost !== "number").length;
  if (missingCost > 0) bullets.push(`${missingCost} línea${missingCost === 1 ? "" : "s"} sin costo de ficha. El margen estimado no es utilidad realizada.`);
  return bullets;
}
