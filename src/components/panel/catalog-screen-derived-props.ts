import { type CatalogProduct } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import { type CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export type UseCatalogScreenDerivedProps = {
  products: CatalogProduct[];
  orders: StoreOrder[];
  query: string;
  filter: CatalogFilterId;
  openQuestionCounts: Record<string, number>;
};