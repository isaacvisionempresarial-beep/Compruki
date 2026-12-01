import { adoptCatalogCosts, catalogCostLines, catalogCostMix, type CostGuide, type StoreOrder } from "@/lib/store-order";
import { catalogCostPreview } from "@/components/panel/catalog-cost-form-copy";

export function catalogCostFormDerived(order: StoreOrder, guides: CostGuide[]) {
  const adopted = adoptCatalogCosts(order, guides);
  const mix = catalogCostMix(order.lines, adopted.lines);
  const mixed = mix.filled && mix.replaced;
  const replacing = adopted.mode === "reemplazar";
  if (adopted.mode === "igual" && !adopted.error && catalogCostLines(order, guides).length === 0) {
    return null;
  }
  const ready = !adopted.error && adopted.mode !== "igual";
  const canSave = ready;
  const preview = ready ? catalogCostPreview(order, adopted.lines) : null;
  return { adopted, mixed, replacing, ready, canSave, preview };
}