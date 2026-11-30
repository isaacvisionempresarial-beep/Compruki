"use client";

import { useMemo } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import {
  catalogDriftText,
  fichaDrift,
  fichaDriftNote,
  outsideCostCopyNote,
  pendingSizeHoldPhrase,
  pendingSizeHolds,
  skuCostGroupNote,
  skuCostGroups,
  skuCostPreviewNote,
  storedSkuLines,
  type StoreOrder,
} from "@/lib/store-order";
import {
  matchesCatalogProduct,
  type CatalogFilterId,
} from "@/components/panel/catalog-screen-shared";

export type CatalogRowDrift = Map<
  string,
  {
    note: string;
    plan: string;
    preview: string;
    outside: string;
    numbers: string[];
    pending: string[];
    cancel: string[];
    incidence: string[];
    returned: string[];
  }
>;

export function useCatalogScreenDerived({
  products,
  orders,
  query,
  filter,
  openQuestionCounts,
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  query: string;
  filter: CatalogFilterId;
  openQuestionCounts: Record<string, number>;
}) {
  const skusInOrders = useMemo(() => {
    const skus = new Set<string>();
    for (const order of orders) {
      for (const line of order.lines) skus.add(line.sku);
    }
    return skus;
  }, [orders]);

  const holds = useMemo(
    () =>
      pendingSizeHolds(
        orders,
        products.map((product) => ({
          sku: product.sku,
          variants: product.variants,
          sizeKind: product.sizeKind ?? null,
        })),
      ),
    [orders, products],
  );

  const rowDrift = useMemo(() => {
    const notes: CatalogRowDrift = new Map();
    for (const product of products) {
      const drift = fichaDrift(storedSkuLines(orders, product.sku), {
        price: product.price,
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      });
      const note = fichaDriftNote(drift, product.price);
      if (!note) continue;
      notes.set(product.sku, {
        note,
        plan: skuCostGroupNote(
          skuCostGroups(storedSkuLines(orders, product.sku), {
            cost: product.cost,
            shipping: product.shipping,
            commissions: product.commissions,
          }),
        ),
        preview: skuCostPreviewNote(orders, product.sku, {
          sku: product.sku,
          cost: product.cost,
          shipping: product.shipping,
          commissions: product.commissions,
        }),
        outside: outsideCostCopyNote(storedSkuLines(orders, product.sku), {
          cost: product.cost,
          shipping: product.shipping,
          commissions: product.commissions,
        }),
        numbers: [...new Set([...drift.priceNumbers, ...drift.costNumbers])],
        pending: drift.pendingNumbers,
        cancel: drift.cancelNumbers,
        incidence: drift.incidenceNumbers,
        returned: drift.returnedNumbers,
      });
    }
    return notes;
  }, [orders, products]);

  const driftText = useMemo(() => catalogDriftText(products, orders), [orders, products]);

  const searched = useMemo(
    () =>
      products.filter((product) => {
        if (!query) return true;
        const openCount = openQuestionCounts[product.sku] ?? 0;
        const openPhrase =
          openCount > 0
            ? openCount === 1
              ? "1 pregunta abierta"
              : `${openCount} preguntas abiertas`
            : "";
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
          (rowDrift.get(product.sku)?.numbers ?? []).some((number) =>
            number.toLocaleLowerCase("es").includes(query),
          )
        );
      }),
    [products, query, holds, rowDrift, openQuestionCounts],
  );

  const visible = useMemo(
    () =>
      searched.filter((product) =>
        matchesCatalogProduct(product, filter, rowDrift.has(product.sku), openQuestionCounts[product.sku] ?? 0),
      ),
    [searched, filter, rowDrift, openQuestionCounts],
  );

  return { skusInOrders, holds, rowDrift, driftText, searched, visible };
}