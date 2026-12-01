import type { CatalogCostPreview } from "@/components/panel/catalog-cost-form-copy-preview";
import { costShiftPhrase, type StoreOrder } from "@/lib/store-order";

export function CatalogCostFormCopyNotesDelivered({
  order,
  ready,
  preview,
}: {
  order: StoreOrder;
  ready: boolean;
  preview: CatalogCostPreview | null;
}) {
  if (order.status !== "entregado" || !order.collected || !ready) return null;
  return (
    <p className="text-sm leading-5 text-muted">
      Este pedido ya está cobrado.
      {preview && preview.realized !== null
        ? ` Si las usas, la utilidad realizada de este pedido ${costShiftPhrase(preview.beforeRealized, preview.realized)}, con el flete y el recaudo que ya están anotados. El total guardado no cambia.`
        : " Si las usas, la utilidad realizada pasa a contarlas, con el flete y el recaudo que ya están anotados. El total guardado no cambia."}
    </p>
  );
}