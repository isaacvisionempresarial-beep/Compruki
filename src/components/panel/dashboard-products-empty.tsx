import { closePhrase, type CloseBasis, type ProductResult } from "@/lib/store-order";
import { type Period } from "@/lib/demo-data";

export function DashboardProductsEmpty({
  productRows,
  widerStorePeriod,
  basis,
}: {
  productRows: ProductResult[];
  widerStorePeriod: Period | null;
  basis: CloseBasis;
}) {
  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">
        {productRows.length > 0
          ? "Ningún producto coincide con la búsqueda."
          : `En este período no hay pedidos confirmados ni devueltos.${widerStorePeriod ? ` En ${closePhrase(widerStorePeriod, basis)} sí hay.` : ""}`}
      </p>
    </div>
  );
}
