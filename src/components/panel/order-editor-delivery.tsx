import { OrderEditorDeliveryBody } from "@/components/panel/order-editor-delivery-body";
import type { StoreOrder } from "@/lib/store-order";

export function OrderEditorDelivery({ order, orders }: { order: StoreOrder; orders: StoreOrder[] }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-entrega">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
      <h2 id="pedido-entrega" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Entrega</h2>
      <OrderEditorDeliveryBody order={order} orders={orders} />
    </section>
  );
}
