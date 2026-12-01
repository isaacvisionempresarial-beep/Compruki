import { orderRealizedMargin, type OrderLine, type StoreOrder } from "@/lib/store-order";
import { ORDER_BACKUP_HEADERS } from "@/lib/commerce-backup-orders-headers";

export { ORDER_BACKUP_HEADERS };

function lineLabel(line: OrderLine) {
  const size = line.variant?.trim() ? `, ${line.variant.trim()}` : "";
  return `${line.quantity} x ${line.title} (${line.sku}${size})`;
}

export function orderBackupRow(order: StoreOrder) {
  const realized = orderRealizedMargin(order);
  return [
    order.number,
    order.status,
    order.collected ? "si" : "no",
    order.createdAt,
    order.customerName,
    order.phone,
    order.document ?? "",
    order.department ?? "",
    order.city,
    order.address,
    order.reference,
    order.lines.map(lineLabel).join("; "),
    order.total,
    order.actualShipping ?? "",
    order.status === "devuelto" && typeof order.returnFreight === "number" ? order.returnFreight : "",
    order.collectionCost ?? "",
    realized ?? "",
    order.providerRef ?? "",
    order.internalNote ?? "",
  ];
}
