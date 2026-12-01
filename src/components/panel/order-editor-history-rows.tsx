import { orderHistoryGrid } from "@/components/panel/order-editor-shared";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function OrderEditorHistoryRows({ history }: { history: StoreOrder["history"] }) {
  return (
    <ol className="divide-y divide-line text-sm">
      {history.map((event) => (
        <li key={event.id} className={cx("grid items-start gap-1 px-3 py-2 md:gap-4", orderHistoryGrid)}>
          <span>
            <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
              Fecha
            </span>
            {formatDay(event.at.slice(0, 10))}
          </span>
          <span>
            <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
              Quién
            </span>
            {event.actorName}
          </span>
          <span className="text-muted">
            <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
              Cambio
            </span>
            {event.summary}
          </span>
        </li>
      ))}
    </ol>
  );
}
