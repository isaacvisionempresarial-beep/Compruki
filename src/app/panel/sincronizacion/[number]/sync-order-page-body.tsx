import type { StoreOrder } from "@/lib/store-order";
import { SyncOrderPageHeader } from "@/app/panel/sincronizacion/[number]/sync-order-page-header";
import { SyncOrderPageNote } from "@/app/panel/sincronizacion/[number]/sync-order-page-note";
import { SyncOrderPageTools } from "@/app/panel/sincronizacion/[number]/sync-order-page-tools";

export function SyncOrderPageBody({ order }: { order: StoreOrder }) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <SyncOrderPageHeader order={order} />
      <SyncOrderPageTools order={order} />
      <SyncOrderPageNote order={order} />
    </div>
  );
}
