import { AttentionSheet } from "@/components/panel/attention-sheet";
import { queueGrid, workQueues } from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import {
  attentionCostAside,
  attentionQueueOpensSync,
  attentionQueueOrderHref,
  orderPriceStayNote,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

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
            <section key={queue.id} className="mt-3 first:mt-0" aria-labelledby={queue.id}>
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Paso</p>
              <h3 id={queue.id} className="mt-0.5 text-sm font-semibold">
                {queue.title} ({queue.rows.length})
              </h3>
              <p className="mt-0.5 text-xs leading-5 text-muted">{queue.hint}</p>
              <div className="elevate-1 mt-2 overflow-hidden rounded-[14px] border border-line bg-card">
                <div
                  className={cx(
                    "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
                    queueGrid,
                  )}
                >
                  <span>Pedido</span>
                  <span>Cliente</span>
                  <span>Siguiente paso</span>
                  <span className="whitespace-nowrap">Herramienta</span>
                </div>
                <ul className="divide-y divide-line">
                  {queue.rows.map((row) => (
                    <li key={row.order.id}>
                      <a
                        href={attentionQueueOrderHref(queue.id, row.order.number)}
                        title={attentionQueueOpensSync(queue.id) ? " El total guardado no cambia." : ""}
                        className={cx("grid items-start gap-3 px-3 py-2 text-sm hover:bg-canvas md:gap-4", queueGrid)}
                      >
                        <span>
                          <span className="text-sm font-bold">{row.order.number}</span>
                          <span className="mt-1 block text-xs text-muted">
                            {formatDay(row.order.createdAt.slice(0, 10))}
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold">{row.order.customerName}</span>
                          <span className="mt-1 block text-xs text-muted">
                            {row.order.city}
                            {row.order.department ? ` · ${row.order.department}` : ""}
                          </span>
                        </span>
                        <span className="min-w-0 leading-5">
                          <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                            Siguiente paso
                          </span>
                          <span className="font-semibold text-warning">{row.note}</span>
                          {row.also.length > 0 ? (
                            <span className="mt-1 block text-xs text-muted">También: {row.also.join(", ")}</span>
                          ) : null}
                          {attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney) ? (
                            <span className="mt-1 block text-xs leading-5 text-muted">
                              {attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney)}
                            </span>
                          ) : null}
                          {orderPriceStayNote(row.order, priceGuides) ? (
                            <span className="mt-1 block text-xs leading-5 text-warning">
                              {orderPriceStayNote(row.order, priceGuides)}
                            </span>
                          ) : null}
                        </span>
                        <span className="whitespace-nowrap font-semibold text-primary md:pt-0.5">{row.cta}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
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
