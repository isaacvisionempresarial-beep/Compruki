import type { CostGuide, StoreOrder } from "@/lib/store-order";
import { CatalogCostFormCopy } from "@/components/panel/catalog-cost-form-copy";
import { CatalogCostFormTools } from "@/components/panel/order-panel-money-catalog-tools";
import { catalogCostFormHelp } from "@/components/panel/order-panel-money-catalog-copy";

type Props = {
  order: StoreOrder; guides: CostGuide[]; canManageOrderMoney: boolean; costPending: boolean; costState: { orderId?: string | null; error?: string | null };
  ready: boolean; mixed: boolean; replacing: boolean; canSave: boolean; preview: Parameters<typeof CatalogCostFormCopy>[0]["preview"];
};

export function CatalogCostFormBody({ order, guides, canManageOrderMoney, costPending, costState, ready, mixed, replacing, canSave, preview }: Props) {
  return (
    <>
      <CatalogCostFormCopy order={order} guides={guides} ready={ready} replacing={replacing} mixed={mixed} preview={preview} />
      {costState.orderId === order.id && costState.error ? <p role="alert" className="text-sm font-semibold text-danger">{costState.error}</p> : null}
      <p className="text-sm leading-5 text-muted">{catalogCostFormHelp({ canManageOrderMoney, canSave, mixed, replacing })}</p>
      <CatalogCostFormTools canManageOrderMoney={canManageOrderMoney} canSave={canSave} costPending={costPending} mixed={mixed} replacing={replacing} />
    </>
  );
}
