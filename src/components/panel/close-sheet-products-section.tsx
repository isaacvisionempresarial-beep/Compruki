import { CloseSheetProductsRow } from "@/components/panel/close-sheet-products-row";
import {
  resultsByProduct,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

type ProductResultRow = ReturnType<typeof resultsByProduct>[number];

export function CloseSheetProductsSection({
  period,
  products,
  orders,
  priceGuides,
  costGuides,
}: {
  period: OrderSpan;
  products: ProductResultRow[];
  orders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
}) {
  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Por producto</p>
      {products.length === 0 ? (
        <p className="mt-2 text-sm text-muted">
          {period === "todo"
            ? "No hay pedidos confirmados ni devueltos."
            : "En este período no hay pedidos confirmados ni devueltos."}
        </p>
      ) : (
        <ul className="mt-2 space-y-2">
          {products.map((row) => (
            <CloseSheetProductsRow
              key={row.sku}
              row={row}
              orders={orders}
              priceGuides={priceGuides}
              costGuides={costGuides}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
