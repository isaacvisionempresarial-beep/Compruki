import { pendingSizeHoldPhrase, type StoreOrder } from "@/lib/store-order";
import { catalogOpenQuestionSearchPhrase } from "@/components/panel/catalog-screen-derived-search-phrases";
import type { CatalogProductMatchesQueryArgs } from "@/components/panel/catalog-screen-derived-search-types";

export type { CatalogSizeHolds, CatalogProductMatchesQueryArgs } from "@/components/panel/catalog-screen-derived-search-types";

export function catalogProductMatchesQuery({
  product,
  query,
  holds,
  rowDrift,
  openQuestionCounts,
}: CatalogProductMatchesQueryArgs) {
  if (!query) return true;
  const openPhrase = catalogOpenQuestionSearchPhrase(openQuestionCounts[product.sku] ?? 0);
  return (
    product.title.toLocaleLowerCase("es").includes(query) ||
    product.sku.toLocaleLowerCase("es").includes(query) ||
    product.category.toLocaleLowerCase("es").includes(query) ||
    product.highlights.toLocaleLowerCase("es").includes(query) ||
    product.answers.toLocaleLowerCase("es").includes(query) ||
    product.variants.some((name) => name.toLocaleLowerCase("es").includes(query)) ||
    (holds.get(product.sku)
      ? pendingSizeHoldPhrase(holds.get(product.sku)!.orders, holds.get(product.sku)!.kind, "ficha")
      : ""
    )
      .toLocaleLowerCase("es")
      .includes(query) ||
    openPhrase.toLocaleLowerCase("es").includes(query) ||
    (rowDrift.get(product.sku)?.note ?? "").toLocaleLowerCase("es").includes(query) ||
    (rowDrift.get(product.sku)?.plan ?? "").toLocaleLowerCase("es").includes(query) ||
    (rowDrift.get(product.sku)?.preview ?? "").toLocaleLowerCase("es").includes(query) ||
    (rowDrift.get(product.sku)?.outside ?? "").toLocaleLowerCase("es").includes(query) ||
    (rowDrift.get(product.sku)?.numbers ?? []).some((number) => number.toLocaleLowerCase("es").includes(query))
  );
}

export function skusFromOrders(orders: StoreOrder[]) {
  const skus = new Set<string>();
  for (const order of orders) {
    for (const line of order.lines) skus.add(line.sku);
  }
  return skus;
}