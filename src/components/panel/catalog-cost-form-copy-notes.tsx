import { costShiftPhrase, orderCostCopyNote } from "@/lib/store-order";
import { CatalogCostFormCopyNotesDelivered } from "@/components/panel/catalog-cost-form-copy-notes-delivered";
import type { CatalogCostFormCopyNotesProps } from "@/components/panel/catalog-cost-form-copy-notes-props";

export function CatalogCostFormCopyNotes({
  order,
  guides,
  ready,
  replacing,
  mixed,
  preview,
}: CatalogCostFormCopyNotesProps) {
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
      {copyNote ? null : <CatalogCostFormCopyNotesDelivered order={order} ready={ready} preview={preview} />}
    </>
  );
}