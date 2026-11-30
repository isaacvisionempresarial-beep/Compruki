"use client";

import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import {
  emptyListMessage,
  orderGrid,
  rowWarnings,
  StatusFilter,
} from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";
import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import { formatCop, formatDay } from "@/lib/format";
import {
  accountHoldNote,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderFocusHref,
  orderPriceStayNote,
  spanPhrase,
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrdersListSection({
  span,
  basis,
  status,
  setStatus,
  query,
  searched,
  present,
  visible,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  span: OrderSpan;
  basis: CloseBasis;
  status: OrderStatus | "todos";
  setStatus: (next: OrderStatus | "todos") => void;
  query: string;
  searched: StoreOrder[];
  present: OrderStatus[];
  visible: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-5" aria-labelledby="lista-pedidos">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lista</p>
      <h2 id="lista-pedidos" className="mt-0.5 text-base font-bold">
        {span === "todo"
          ? "Todos los pedidos"
          : basis === "movidos"
            ? `Movidos ${spanPhrase(span)}`
            : `Creados ${spanPhrase(span)}`}
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Buscar o filtrar solo cambia esta lista. En cada pedido se abre la ficha. No cobra ni cambia el total guardado.
      </p>
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrar por estado">
          <StatusFilter
            label="Todos"
            count={searched.length}
            selected={status === "todos"}
            onSelect={() => setStatus("todos")}
          />
          {present.map((item) => (
            <StatusFilter
              key={item}
              label={STATUS_LABEL[item]}
              count={searched.filter((order) => order.status === item).length}
              selected={status === item}
              onSelect={() => setStatus(item)}
            />
          ))}
        </div>
      </div>
      {visible.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">{emptyListMessage(query, status, span)}</p>
        </div>
      ) : (
        <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
          <div
            className={cx(
              "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
              orderGrid,
            )}
          >
            <span>Pedido</span>
            <span>Cliente</span>
            <span className="text-right">Total guardado</span>
            <span>Estado</span>
            <span>Abrir</span>
          </div>
          <ul className="divide-y divide-line">
            {visible.map((order) => {
              const notes = rowWarnings(order, sizeGuides, canManageOrderMoney);
              const drift = orderPriceStayNote(order, priceGuides);
              const costNote = costDriftNote(costDrift(order, costGuides));
              const copyNote = orderCostCopyNote(order, costGuides);
              const hold = drift || costNote ? accountHoldNote(order.status) : "";
              return (
                <li key={order.id}>
                  <a
                    href={orderFocusHref(order.number)}
                    className={cx("grid items-start gap-3 px-3 py-2 hover:bg-canvas md:gap-4", orderGrid)}
                  >
                    <span>
                      <span className="text-sm font-bold">{order.number}</span>
                      <span className="mt-1 block text-xs text-muted">
                        {formatDay(order.createdAt.slice(0, 10))}
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{order.customerName}</span>
                      <span className="mt-1 block text-xs text-muted">
                        {order.city}
                        {order.department ? ` · ${order.department}` : ""}
                      </span>
                      {notes.map((note) => (
                        <span key={note} className="mt-2 block text-sm leading-5 text-warning">
                          {note}
                        </span>
                      ))}
                      {drift ? <span className="mt-2 block text-sm leading-5 text-warning">{drift}</span> : null}
                      {costNote ? (
                        <span className="mt-2 block text-sm leading-5 text-warning">{costNote}</span>
                      ) : null}
                      {copyNote ? <span className="mt-1 block text-sm leading-5">{copyNote}</span> : null}
                      {hold ? <span className="mt-2 block text-sm leading-5 text-warning">{hold}</span> : null}
                    </span>
                    <span className="text-sm font-semibold tabular-nums md:pt-0.5 md:text-right">
                      <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                        Total guardado
                      </span>
                      {formatCop(order.total)}
                    </span>
                    <span className="md:pt-0.5">
                      <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                        Estado
                      </span>
                      <span className="inline-flex flex-wrap items-center gap-1.5">
                        <StatusPill status={order.status} />
                        {order.collected ? <CollectedPill /> : null}
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-primary md:pt-0.5">Abrir</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
