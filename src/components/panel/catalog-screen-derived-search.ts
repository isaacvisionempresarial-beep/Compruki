import type { SizeKind } from "@/lib/catalog";
import { pendingSizeHoldPhrase, type StoreOrder } from "@/lib/store-order";
import { type CatalogProduct } from "@/lib/catalog";
import type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

type CatalogSizeHolds = Map<string, { orders: number; kind: SizeKind }>;

export function catalogProductMatchesQuery({
  product,
  query,
  holds,
  rowDrift,
  openQuestionCounts,
}: {
  product: CatalogProduct;
  query: string;
  holds: CatalogSizeHolds;
  rowDrift: CatalogRowDrift;
  openQuestionCounts: Record<string, number>;
}) {
  if (!query) return true;
  const openCount = openQuestionCounts[product.sku] ?? 0;
  const openPhrase =
    openCount > 0 ? (openCount === 1 ? "1 pregunta abierta" : `${openCount} preguntas abiertas`) : "";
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