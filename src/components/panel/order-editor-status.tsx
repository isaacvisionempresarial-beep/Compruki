import { OrderEditorStatusMoney } from "@/components/panel/order-editor-status-money";
import { OrderEditorStatusQueues } from "@/components/panel/order-editor-status-queues";
import {
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorStatus({
  order,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  actionError,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  actionError: string | null;
}) {
  return (
    <section
      className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-resumen"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Situación</p>
      <h2 id="pedido-resumen" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Estado
      </h2>
      <OrderEditorStatusMoney order={order} priceGuides={priceGuides} costGuides={costGuides} />
      <OrderEditorStatusQueues
        order={order}
        sizeGuides={sizeGuides}
        canManageOrderMoney={canManageOrderMoney}
        actionError={actionError}
      />
    </section>
  );
}