import { STATUS_LABEL } from "@/lib/demo-data";
import {
  resultDriftNote,
  resultsByProduct,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { CloseSheetProductsRowMetrics } from "@/components/panel/close-sheet-products-row-metrics";

type ProductResultRow = ReturnType<typeof resultsByProduct>[number];

export function CloseSheetProductsRow({
  row,
  orders,
  priceGuides,
  costGuides,
}: {
  row: ProductResultRow;
  orders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
}) {
  const sources = row.sources
    .map((source) => `${source.number} ${STATUS_LABEL[source.status]}`)
    .join(" · ");
  const drift = resultDriftNote(orders, row.sku, priceGuides, costGuides);

  return (
    <li className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
      <p className="text-sm font-semibold">{row.title}</p>
      <p className="mt-0.5 text-xs text-muted">{row.sku}</p>
      {sources ? <p className="mt-1 text-xs text-muted">{sources}</p> : null}
      <CloseSheetProductsRowMetrics row={row} />
      {drift ? <p className="mt-2 text-xs leading-5 text-warning">{drift}</p> : null}
    </li>
  );
}
