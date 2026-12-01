import { phonesMatchLast10 } from "@/lib/crm-contacts";
import { orderMatchHaystack } from "@/components/panel/orders-screen-matches-order-haystack";
import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export function matchesOrder(
  order: StoreOrder,
  query: string,
  guides: SizeGuide[],
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  if (!query) return true;
  if (phonesMatchLast10(order.phone, query)) return true;
  return orderMatchHaystack(order, guides, priceGuides, costGuides).some((value) =>
    value.toLocaleLowerCase("es").includes(query),
  );
}
