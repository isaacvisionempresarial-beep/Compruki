import type { StoreOrder } from "@/lib/store-order";
import { csv } from "@/lib/commerce-backup-format";
import { ORDER_BACKUP_HEADERS, orderBackupRow } from "@/lib/commerce-backup-orders-row";

export function ordersToBackupCsv(orders: StoreOrder[]) {
  const rows = [...orders].sort((left, right) => right.number.localeCompare(left.number, "es"));
  return csv(ORDER_BACKUP_HEADERS, rows.map(orderBackupRow));
}
