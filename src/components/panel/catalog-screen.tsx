"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import { usePanelQuery } from "@/components/panel/panel-shell";
import { CatalogListSection } from "@/components/panel/catalog-list-section";
import {
  CATALOG_FILTERS,
  matchesCatalogProduct,
  type CatalogFilterId,
} from "@/components/panel/catalog-screen-shared";

export { ProductEditor, ProductDangerZone } from "@/components/panel/product-editor";

export function CatalogScreen({
  products,
  orders,
  canManageCommerce = false,
  openQuestionCounts = {},
  initialFilter = "todos",
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  canManageCommerce?: boolean;
  openQuestionCounts?: Record<string, number>;
  initialFilter?: CatalogFilterId;
}) {
  const [filter, setFilter] = useState<CatalogFilterId>(() =>
    CATALOG_FILTERS.some((item) => item.id === initialFilter) ? initialFilter : "todos",
  );
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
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
        products.map((product) => ({ sku: product.sku, variants: product.variants, sizeKind: product.sizeKind ?? null })),
      ),
    [orders, products],
  );
  const rowDrift = useMemo(() => {
    const notes = new Map<string, { note: string; plan: string; preview: string; outside: string; numbers: string[]; pending: string[]; cancel: string[]; incidence: string[]; returned: string[] }>();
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
          (holds.get(product.sku) ? pendingSizeHoldPhrase(holds.get(product.sku)!.orders, holds.get(product.sku)!.kind, "ficha") : "")
            .toLocaleLowerCase("es")
            .includes(query) ||
          openPhrase.toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.note ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.plan ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.preview ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.outside ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.numbers ?? []).some((number) => number.toLocaleLowerCase("es").includes(query))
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

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
          <h1 className="mt-0.5 text-[22px] leading-7 font-extrabold tracking-tight">Catálogo</h1>
          <p className="mt-0.5 text-xs text-muted">
            {products.length === 1 ? "1 ficha" : `${products.length} fichas`}
            {" · "}precio y margen de cada producto
            {!canManageCommerce ? " · alta solo propietario" : null}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canManageCommerce ? (
            <Link
              href="/panel/catalogo/nuevo"
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
            >
              Nuevo producto
            </Link>
          ) : null}
          <Link
            href="/panel/rentabilidad"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Rentabilidad
          </Link>
          <button
            type="button"
            disabled
            title="Cuando Dropi esté autorizado"
            className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] bg-subtle px-3 text-sm font-semibold text-muted"
          >
            Importar Dropi
          </button>
        </div>
      </div>

      <CatalogListSection
        products={products}
        searched={searched}
        visible={visible}
        filter={filter}
        setFilter={setFilter}
        rowDrift={rowDrift}
        openQuestionCounts={openQuestionCounts}
        query={query}
        canManageCommerce={canManageCommerce}
        driftText={driftText}
        skusInOrders={skusInOrders}
        holds={holds}
      />
    </div>
  );
}