import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { orderCustomerPayable } from "@/lib/loyalty-math";
import type { StoreOrder } from "@/lib/store-order";
import type { PhoneOrderChip } from "@/lib/crm-contacts-types";

export type PhoneOrderSource = Pick<
  StoreOrder,
  "number" | "phone" | "status" | "total" | "createdAt" | "pointsDiscountCop" | "sameShipDiscountCop"
>;

export function phoneOrderChip(order: PhoneOrderSource): PhoneOrderChip {
  return {
    number: order.number,
    statusLabel: STATUS_LABEL[order.status] ?? order.status,
    totalLabel: formatCop(
      orderCustomerPayable(order.total, order.pointsDiscountCop, order.sameShipDiscountCop),
    ),
  };
}
