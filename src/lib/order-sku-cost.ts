/** Notas de costo por SKU / ficha vs pedidos. */

export type { SkuCostLine, SkuCostOrder } from "@/lib/order-sku-cost-types";

export { skuCostGroups, skuCostGroupNote } from "@/lib/order-sku-cost-groups";

export {
  outsideCostCopyNote,
  periodCostShiftNote,
  skuCostPreviewNote,
} from "@/lib/order-sku-cost-notes";

export { catalogDriftText } from "@/lib/order-sku-cost-catalog";