import { formatCop } from "@/lib/format";
import {
  catalogCostLines,
  costDrift,
  type CostGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function CatalogCostFormCopyList({
  order,
  guides,
}: {
  order: StoreOrder;
  guides: CostGuide[];
}) {
  const rows = catalogCostLines(order, guides);
  return (
    <ul className="space-y-1 text-sm leading-5">
      {costDrift(order, guides).map((drift) => (
        <li key={`hoy:${drift.sku}`}>
          {drift.title}: hoy {drift.fields.map((field) => `${field.label} ${formatCop(field.current)}`).join(", ")}. Guardado:{" "}
          {drift.fields.map((field) => `${field.label} ${formatCop(field.stored)}`).join(", ")}.
        </li>
      ))}
      {rows.map((row, index) => (
        <li key={`${row.sku}:${index}`}>
          {row.ready
            ? `${row.title}: costo ${formatCop(row.cost)}, envío estimado ${formatCop(row.shipping)}, comisiones estimadas ${formatCop(row.commissions)}.`
            : `${row.title}: la ficha ya no tiene esas cifras.`}
        </li>
      ))}
    </ul>
  );
}
