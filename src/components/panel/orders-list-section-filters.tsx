"use client";

import { StatusFilter } from "@/components/panel/orders-screen-shared";
import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import type { StoreOrder } from "@/lib/store-order";

export function OrdersListSectionFilters({
  status,
  setStatus,
  searched,
  present,
}: {
  status: OrderStatus | "todos";
  setStatus: (next: OrderStatus | "todos") => void;
  searched: StoreOrder[];
  present: OrderStatus[];
}) {
  return (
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
  );
}