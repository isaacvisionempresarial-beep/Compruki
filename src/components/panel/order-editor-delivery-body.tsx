import { OrderEditorDeliveryForms } from "@/components/panel/order-editor-delivery-forms";
import { OrderEditorDeliveryMatches } from "@/components/panel/order-editor-delivery-matches";
import { OrderEditorDeliverySummary } from "@/components/panel/order-editor-delivery-summary";
import { samePhoneMatches, type StoreOrder } from "@/lib/store-order";

export function OrderEditorDeliveryBody({ order, orders }: { order: StoreOrder; orders: StoreOrder[] }) {
  const phoneMatches = samePhoneMatches(order, orders);

  return (
    <>
      <OrderEditorDeliverySummary order={order} />
      <OrderEditorDeliveryMatches phoneMatches={phoneMatches} />
      <OrderEditorDeliveryForms order={order} />
    </>
  );
}
