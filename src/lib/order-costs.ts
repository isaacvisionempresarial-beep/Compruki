/** Costos de ficha, márgenes y utilidad realizada. */

export type { CostGuide, CostLine, CostOrder, SkuCostScope } from "@/lib/order-costs-types";
export { skuCostScope } from "@/lib/order-costs-types";

export {
  accountHoldNote,
  catalogCostQueueNote,
  collectionAmountSummary,
  collectionMarkSummary,
  costQueueWarning,
  orderCostCopyNote,
  shippingClearedSummary,
  storedUtilityCaveat,
} from "@/lib/order-costs-notes";

export {
  appliedCollectionCost,
  costShiftPhrase,
  lineMargin,
  orderMargin,
  orderRealizedMargin,
  previewMarginsWithCatalogCosts,
  previewMarginsWithFreight,
  recordedReturnFreight,
} from "@/lib/order-costs-margin";

export {
  adoptCatalogCosts,
  adoptSkuCosts,
  catalogCostLines,
  catalogCostMix,
  catalogCostSummary,
  collectedWithoutCost,
  needsCatalogCost,
  readyCostGuide,
} from "@/lib/order-costs-adopt";