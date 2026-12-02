import { BuyerNoteReview, ClosedDepartmentForm, DeliveryForm } from "@/components/panel/order-panel-forms";
import { canEditDelivery, needsClosedDepartment, type StoreOrder } from "@/lib/store-order";

export function OrderEditorDeliveryForms({ order }: { order: StoreOrder }) {
  return (
    <>
      {order.buyerNote ? <BuyerNoteReview order={order} /> : null}
      {canEditDelivery(order) ? <DeliveryForm order={order} /> : null}
      {needsClosedDepartment(order) ? <ClosedDepartmentForm order={order} /> : null}
    </>
  );
}
