import { OrderEditorDelivery } from "@/components/panel/order-editor-delivery";
import { OrderEditorDropi, OrderEditorHistory, OrderEditorNotes } from "@/components/panel/order-editor-meta";
import { OrderEditorProducts } from "@/components/panel/order-editor-products";
import type { OrderEditorProps } from "@/components/panel/order-editor-screen-props";

export function OrderEditorLayoutBody({
  order,
  orders,
  products,
  priceGuides = [],
  costGuides,
  canManageOrderMoney = false,
}: Pick<
  OrderEditorProps,
  "order" | "orders" | "products" | "priceGuides" | "costGuides" | "canManageOrderMoney"
>) {
  return (
    <>
      <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
        <OrderEditorProducts
          order={order}
          products={products}
          priceGuides={priceGuides}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
        />
        <OrderEditorDelivery order={order} orders={orders} />
      </div>

      <OrderEditorDropi order={order} />
      <OrderEditorNotes order={order} />
      <OrderEditorHistory order={order} />
    </>
  );
}
