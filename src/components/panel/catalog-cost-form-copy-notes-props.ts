import type { CatalogCostPreview } from "@/components/panel/catalog-cost-form-copy-preview";
import type { CostGuide, StoreOrder } from "@/lib/store-order";

export type CatalogCostFormCopyNotesProps = {
  order: StoreOrder;
  guides: CostGuide[];
  ready: boolean;
  replacing: boolean;
  mixed: boolean;
  preview: CatalogCostPreview | null;
};