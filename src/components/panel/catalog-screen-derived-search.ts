import { pendingSizeHoldPhrase, type StoreOrder } from "@/lib/store-order";
import { catalogOpenQuestionSearchPhrase } from "@/components/panel/catalog-screen-derived-search-phrases";
import type { CatalogProductMatchesQueryArgs } from "@/components/panel/catalog-screen-derived-search-types";

export type {
  CatalogSizeHolds,
  CatalogProductMatchesQueryArgs,
} from "@/components/panel/catalog-screen-derived-search-types";

export function catalogProductMatchesQuery({
  product,
  query,
  holds,
  rowDrift,
  openQuestionCounts,
}: CatalogProductMatchesQueryArgs) {
  if (!query) return true;
  const has = (value: string) => value.toLocaleLowerCase("es").includes(query);
  const hold = holds.get(product.sku);
  const drift = rowDrift.get(product.sku);
  const openPhrase = catalogOpenQuestionSearchPhrase(openQuestionCounts[product.sku] ?? 0);
  return (
    has(product.title) ||
    has(product.sku) ||
    has(product.category) ||
    has(product.highlights) ||
    has(product.answers) ||
    has(product.warehouseCity ?? "") ||
    has(product.supplierContact ?? "") ||
    has(product.dropiShipGroupId ?? "") ||
    has(product.dropiShipGroupLabel ?? "") ||
    has(`stock ${Math.max(0, Math.floor(Number(product.stock) || 0))}`) ||
    product.variants.some((name) => has(name)) ||
    has(hold ? pendingSizeHoldPhrase(hold.orders, hold.kind, "ficha") : "") ||
    has(openPhrase) ||
    has(drift?.note ?? "") ||
    has(drift?.plan ?? "") ||
    has(drift?.preview ?? "") ||
    has(drift?.outside ?? "") ||
    (drift?.numbers ?? []).some((number) => has(number))
  );
}

export function skusFromOrders(orders: StoreOrder[]) {
  return new Set(orders.flatMap((order) => order.lines.map((line) => line.sku)));
}
