import type { CatalogCostPreview } from "@/components/panel/catalog-cost-form-copy-preview";
import {
  costShiftPhrase,
  orderCostCopyNote,
  type CostGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function CatalogCostFormCopyNotes({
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
  preview: CatalogCostPreview | null;
}) {
  const copyNote = orderCostCopyNote(order, guides);

  return (
    <>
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
