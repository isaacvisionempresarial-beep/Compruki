import type { StoreOrder, validateDelivery } from "@/lib/store-order";

type CheckedDelivery = NonNullable<ReturnType<typeof validateDelivery>["value"]>;

export function sameDelivery(current: StoreOrder, next: CheckedDelivery) {
  return (
    current.customerName === next.customerName &&
    current.phone === next.phone &&
    current.city === next.city &&
    (current.department?.trim() ?? "") === next.department &&
    (current.document ?? "") === next.document &&
    current.address === next.address &&
    current.reference === next.reference
  );
}
