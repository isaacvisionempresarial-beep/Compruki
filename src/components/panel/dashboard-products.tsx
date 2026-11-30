"use client";

import Link from "next/link";
import { CloseSheet } from "@/components/panel/close-sheet";
import { type Period } from "@/lib/demo-data";
import { cx } from "@/lib/cx";
import { closePhrase, type CloseBasis, type CostGuide, type PriceGuide, type ProductResult, type SizeGuide, type StoreOrder } from "@/lib/store-order";
import { homeProductGrid } from "@/components/panel/dashboard-product-helpers";
export { productSearchHaystack } from "@/components/panel/dashboard-product-helpers";
import { DashboardProductRow } from "@/components/panel/dashboard-product-row";

export function DashboardProductSection({
  productResults,
  productRows,
  widerStorePeriod,
  storePeriod,
  basis,
  storeInPeriod,
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  productResults: ProductResult[];
  productRows: ProductResult[];
  widerStorePeriod: Period | null;
  storePeriod: Period;
  basis: CloseBasis;
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="por-producto">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
          <h2 id="por-producto" className="mt-0.5 text-base font-bold">
            Por producto ({productResults.length})
          </h2>
          <p className="mt-0.5 text-xs text-muted">Mismo período y fecha que las cifras de arriba.</p>
        </div>
        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link
            href="/panel/rentabilidad"
            className="inline-flex h-8 items-center rounded-[10px] border border-line bg-canvas px-2.5 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Rentabilidad
          </Link>
        </nav>
      </div>
      {productResults.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            {productRows.length > 0
              ? "Ningún producto coincide con la búsqueda."
              : `En este período no hay pedidos confirmados ni devueltos.${widerStorePeriod ? ` En ${closePhrase(widerStorePeriod, basis)} sí hay.` : ""}`}
          </p>
        </div>
      ) : (
        <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
          <div
            className={cx(
              "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
              homeProductGrid,
            )}
          >
            <span>Producto</span>
            <span className="text-right">Margen estimado</span>
            <span className="text-right">Utilidad realizada</span>
            <span className="text-right">Devuelto</span>
          </div>
          <ul className="divide-y divide-line">
            {productResults.map((row) => (
              <DashboardProductRow
                key={row.sku}
                row={row}
                storeInPeriod={storeInPeriod}
                storeOrders={storeOrders}
                priceGuides={priceGuides}
                costGuides={costGuides}
                canManageOrderMoney={canManageOrderMoney}
              />
            ))}
          </ul>
        </div>
      )}
      <CloseSheet
        orders={storeInPeriod}
        rest={storeOrders.filter((order) => !storeInPeriod.some((shown) => shown.number === order.number))}
        period={storePeriod}
        basis={basis}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        fieldId="cierre-tienda"
      />
    </section>
  );
}