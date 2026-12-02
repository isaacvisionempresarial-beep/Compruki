import { emptyListMessage } from "@/components/panel/orders-screen-shared";
import type { OrdersListSectionTableProps as Props } from "@/components/panel/orders-list-section-table-props";

export function OrdersListSectionTableEmpty({ query, status, span }: Pick<Props, "query" | "status" | "span">) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">{emptyListMessage(query, status, span)}</p>
    </div>
  ); }
