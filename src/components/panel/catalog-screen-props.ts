import { type CatalogProduct } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import type { CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export type CatalogScreenProps = {
  products: CatalogProduct[];
  orders: StoreOrder[];
  canManageCommerce?: boolean;
  openQuestionCounts?: Record<string, number>;
  initialFilter?: CatalogFilterId; };