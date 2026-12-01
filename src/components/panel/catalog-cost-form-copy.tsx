import { formatCop } from "@/lib/format";
import {
  catalogCostLines,
  costDrift,
  costShiftPhrase,
  orderCostCopyNote,
  orderMargin,
  orderRealizedMargin,
  type CostGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function catalogCostPreview(order: StoreOrder, adoptedLines: StoreOrder["lines"]) {
  return {
    beforeEstimated: orderMargin(order),
    estimated: orderMargin({ ...order, lines: adoptedLines }),
    beforeRealized: orderRealizedMargin(order),
    realized: orderRealizedMargin({ ...order, lines: adoptedLines }),
  };
}

export function CatalogCostFormCopy({
  order,
  guides,
  ready,
  replacing,
  mixed,
  preview,
}: {
  order: StoreOrder;
  guides: CostGuide[];
  ready: boolean;
  replacing: boolean;
  mixed: boolean;
  preview: ReturnType<typeof catalogCostPreview> | null;
}) {
  const rows = catalogCostLines(order, guides);
  const copyNote = orderCostCopyNote(order, guides);

  return (
    <>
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
      <p className="text-sm leading-5 text-muted">
        {mixed
          ? "Estas cifras anotan lo que falta y reemplazan lo que ya no coincide. El precio no cambia. El total guardado no cambia. No es dinero cobrado."
          : replacing
            ? "Estas cifras reemplazan el costo guardado de este pedido. El precio no cambia. El total guardado no cambia. No es dinero cobrado."
            : "El precio de este pedido no cambia. El total guardado no cambia. Siguen siendo cifras estimadas. Al usarlas se anotan en este pedido; no es un guardado vacío."}
      </p>
      {copyNote ? (
        <p className="text-sm leading-5 text-ink">{copyNote}</p>
      ) : preview && preview.estimated !== null ? (
        <p className="text-sm leading-5 text-ink">
          Si las usas, el margen estimado de este pedido {costShiftPhrase(preview.beforeEstimated, preview.estimated)}. No es dinero cobrado. El
          total guardado no cambia.
        </p>
      ) : null}
      {copyNote ? null : order.status === "entregado" && order.collected && ready ? (
        <p className="text-sm leading-5 text-muted">
          Este pedido ya está cobrado.
          {preview && preview.realized !== null
            ? ` Si las usas, la utilidad realizada de este pedido ${costShiftPhrase(preview.beforeRealized, preview.realized)}, con el flete y el recaudo que ya están anotados. El total guardado no cambia.`
            : " Si las usas, la utilidad realizada pasa a contarlas, con el flete y el recaudo que ya están anotados. El total guardado no cambia."}
        </p>
      ) : null}
    </>
  );
}