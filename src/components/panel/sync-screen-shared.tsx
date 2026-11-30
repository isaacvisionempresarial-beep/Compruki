import type { StoreOrder } from "@/lib/store-order";

export const syncGrid = "md:grid-cols-[6.75rem_minmax(0,1.4fr)_12.5rem_9rem_4.25rem]";

export function matchesSync(order: StoreOrder, query: string) {
  if (!query) return true;
  return [order.number, order.customerName, order.city, order.providerRef ?? "", "dropi", ...order.lines.flatMap((line) => [line.title, line.sku])].some(
    (value) => value.toLocaleLowerCase("es").includes(query),
  );
}