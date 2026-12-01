import { AttentionSheet } from "@/components/panel/attention-sheet";
import { OrdersAttentionQueueSection } from "@/components/panel/orders-attention-queue";
import { workQueues } from "@/components/panel/orders-screen-shared";
import { type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export function OrdersAttentionSection({
  orders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const work = workQueues(orders, sizeGuides, canManageOrderMoney, costGuides);

  return (
    <section className="mt-5" aria-labelledby="por-atender">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
      <h2 id="por-atender" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Por atender
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Cada pedido sale una sola vez, en su siguiente paso. Ábrelo para completar el dato o la herramienta.
        {canManageOrderMoney
          ? " Ahí se confirma, se anota la entrega, el despacho y el cobro."
          : " Si puedes hacer algo, ese es el paso. El flete, el costo y el cobro quedan después y los guarda el propietario."}
      </p>
      {work.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">No hay pedidos esperando un dato o una herramienta.</p>
        </div>
      ) : (
        <div className="mt-2">
          {work.map((queue) => (
            <OrdersAttentionQueueSection
              key={queue.id}
              queue={queue}
              costGuides={costGuides}
              canManageOrderMoney={canManageOrderMoney}
              priceGuides={priceGuides}
            />
          ))}
        </div>
      )}
      <AttentionSheet
        orders={orders}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}