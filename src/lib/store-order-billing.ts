/** Re-exporta economía de pedido: costos, drift y costos por SKU. */

export type { CostGuide, SkuCostScope } from "@/lib/order-costs";
export {
  accountHoldNote,
  adoptCatalogCosts,
  adoptSkuCosts,
  appliedCollectionCost,
  catalogCostLines,
  catalogCostMix,
  catalogCostQueueNote,
  catalogCostSummary,
  collectedWithoutCost,
  collectionAmountSummary,
  collectionMarkSummary,
  costQueueWarning,
  costShiftPhrase,
  lineMargin,
  needsCatalogCost,
  orderCostCopyNote,
  orderMargin,
  orderRealizedMargin,
  previewMarginsWithCatalogCosts,
  previewMarginsWithFreight,
  readyCostGuide,
  recordedReturnFreight,
  shippingClearedSummary,
  skuCostScope,
  storedUtilityCaveat,
} from "@/lib/order-costs";

export type { PriceGuide, StoredSkuLine } from "@/lib/order-drift";
export {
  costDrift,
  costDriftNote,
  fichaDrift,
  fichaDriftNote,
  orderPriceStayNote,
  priceDrift,
  priceDriftNote,
  resultDriftNote,
  storedSkuLines,
} from "@/lib/order-drift";

export {
  catalogDriftText,
  outsideCostCopyNote,
  periodCostShiftNote,
  skuCostGroupNote,
  skuCostGroups,
  skuCostPreviewNote,
} from "@/lib/order-sku-cost";