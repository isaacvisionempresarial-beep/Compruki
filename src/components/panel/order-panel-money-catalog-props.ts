import type { CostGuide, StoreOrder } from "@/lib/store-order";

export type CatalogCostFormProps = {
  order: StoreOrder;
  guides: CostGuide[];
  canManageOrderMoney: boolean;
};