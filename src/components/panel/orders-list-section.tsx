"use client";

import { OrdersListSectionFilters } from "@/components/panel/orders-list-section-filters";
import { OrdersListSectionTable } from "@/components/panel/orders-list-section-table";
import type { OrdersListSectionProps } from "@/components/panel/orders-list-section-props";
import { spanPhrase } from "@/lib/store-order";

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
}: OrdersListSectionProps) {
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
      <OrdersListSectionFilters
        status={status}
        setStatus={setStatus}
        searched={searched}
        present={present}
      />
      <OrdersListSectionTable
        query={query}
        status={status}
        span={span}
        visible={visible}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}
