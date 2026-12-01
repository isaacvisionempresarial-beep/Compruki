import { type StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";

export type OrderPanelLinesFormProps = {
  order: StoreOrder;
  products: OrderableProduct[];
  canManageOrderMoney: boolean;
};