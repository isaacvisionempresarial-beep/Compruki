import { CatalogCostFormCopyList } from "@/components/panel/catalog-cost-form-copy-list";
import { CatalogCostFormCopyNotes } from "@/components/panel/catalog-cost-form-copy-notes";
import {
  catalogCostPreview,
  type CatalogCostPreview,
} from "@/components/panel/catalog-cost-form-copy-preview";
import type { CostGuide, StoreOrder } from "@/lib/store-order";

export { catalogCostPreview } from "@/components/panel/catalog-cost-form-copy-preview";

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
  preview: CatalogCostPreview | null;
}) {
  return (
    <>
      <CatalogCostFormCopyList order={order} guides={guides} />
      <CatalogCostFormCopyNotes
        order={order}
        guides={guides}
        ready={ready}
        replacing={replacing}
        mixed={mixed}
        preview={preview}
      />
    </>
  );
}
