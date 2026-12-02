import type { StoreOrder } from "@/lib/store-order";

export function OrdersDispatchSheetRowInfo({ order }: { order: StoreOrder }) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-bold">{order.number}</p><p className="mt-0.5 text-sm font-semibold">{order.customerName}</p>
      <p className="mt-0.5 text-xs text-muted">{order.phone}{" · "}{[order.city, order.department].filter(Boolean).join(" · ")}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{order.address}{order.reference ? ` · ${order.reference}` : ""}</p>
    </div>
  );
}
