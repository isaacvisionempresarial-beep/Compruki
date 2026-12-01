import type { StoreOrder } from "@/lib/store-order";
import { SyncHead, SyncRow } from "@/components/panel/sync-table";

export function SyncNotedPanelList({ orders }: { orders: StoreOrder[] }) {
  return (
    <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
      <SyncHead />
      <ul className="divide-y divide-line">
        {orders.map((order) => (
          <SyncRow key={order.id} order={order} number={order.providerRef ?? ""} cta="Ver" />
        ))}
      </ul>
    </div>
  );
}
