import type { StoreOrder } from "@/lib/store-order";

type DeliveryValue = Pick<StoreOrder, "customerName" | "phone" | "city" | "address" | "reference"> & {
  department: string;
  document: string;
};

export function sameDelivery(current: StoreOrder, next: DeliveryValue) {
  return (
    current.customerName === next.customerName && current.phone === next.phone && current.city === next.city &&
    (current.department?.trim() ?? "") === next.department && (current.document ?? "") === next.document &&
    current.address === next.address && current.reference === next.reference
  );
}
