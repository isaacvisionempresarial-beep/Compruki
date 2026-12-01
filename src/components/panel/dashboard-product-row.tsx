"use client";

import Link from "next/link";
import { STATUS_LABEL } from "@/lib/demo-data";
import { cx } from "@/lib/cx";
import { orderFocusHref, resultDriftNote, type CostGuide, type PriceGuide, type ProductResult, type StoreOrder } from "@/lib/store-order";
import {
  homeProductGrid,
  outsideCopyNote,
  periodCostPreview,
} from "@/components/panel/dashboard-product-helpers";
import { DashboardProductRowFigures } from "@/components/panel/dashboard-product-row-figures";

export function DashboardProductRow({
  row,
  storeInPeriod,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  row: ProductResult;
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const drift = resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides);
  const periodCost = periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides);
  const outside = outsideCopyNote(storeOrders, row.sku, costGuides);

  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", homeProductGrid)}>
      <div className="min-w-0">
        <p className="text-base font-bold">{row.title}</p>
        <p className="mt-1 text-xs text-muted">{row.sku}</p>
        {drift ? <p className="mt-1 text-xs leading-5 text-warning">{drift}</p> : null}
        {periodCost ? <p className="mt-1 text-xs leading-5">{periodCost}</p> : null}
        {outside ? <p className="mt-1 text-xs leading-5">{outside}</p> : null}
        {row.sources.length > 0 ? (
          <ul className="mt-2 space-y-1 text-sm leading-5">
            {row.sources.map((source) => (
              <li key={source.number}>
                <Link href={orderFocusHref(source.number)} className="font-semibold text-accent-strong">
                  {source.number}
                </Link>
                <span className="text-muted"> · {STATUS_LABEL[source.status]}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <DashboardProductRowFigures row={row} canManageOrderMoney={canManageOrderMoney} />
    </li>
  );
}
