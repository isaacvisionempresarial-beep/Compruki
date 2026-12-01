"use client";

import { OrdersListRow } from "@/components/panel/orders-list-row";
import {
  emptyListMessage,
  orderGrid,
  StatusFilter,
} from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";
import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import {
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
            {visible.map((order) => (
              <OrdersListRow
                key={order.id}
                order={order}
                sizeGuides={sizeGuides}
                priceGuides={priceGuides}
                costGuides={costGuides}
                canManageOrderMoney={canManageOrderMoney}
              />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
