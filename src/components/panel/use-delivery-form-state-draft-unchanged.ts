import type { StoreOrder, validateDelivery } from "@/lib/store-order";

type DeliveryDraft = NonNullable<ReturnType<typeof validateDelivery>["value"]>;

export function isDeliveryDraftUnchanged(draft: DeliveryDraft | null | undefined, order: StoreOrder) {
  return (
    Boolean(draft) &&
    draft!.customerName === order.customerName &&
    draft!.phone === order.phone &&
    draft!.city === order.city &&
    draft!.department === (order.department ?? "") &&
    draft!.address === order.address &&
    draft!.reference === order.reference &&
    draft!.document === (order.document ?? "")
  );
}
