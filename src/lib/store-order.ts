/** Tipos canónicos de pedido y barrel de re-exports del dominio order-*. */
import type { SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";

export type OrderLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type OrderEvent = {
  id: string;
  at: string;
  actorName: string;
  summary: string;
};

export type StoreOrder = {
  id: string;
  number: string;
  idempotencyKey: string;
  viewToken: string;
  status: OrderStatus;
  collected: boolean;
  createdAt: string;
  customerName: string;
  phone: string;
  document?: string;
  city: string;
  department?: string;
  address: string;
  reference: string;
  lines: OrderLine[];
  total: number;
  payment: "contra_entrega";
  campaignEntry?: boolean;
  providerRef?: string;
  internalNote?: string;
  customerReason?: string;
  buyerNote?: string;
  /** Cuándo el panel marcó que leyó el aviso del comprador. Se limpia si el cliente actualiza el aviso. */
  buyerNoteSeenAt?: string;
  customerNotifiedAt?: string;
  /** Cuenta de comprador (Supabase Auth) que creó el pedido. */
  customerUserId?: string;
  customerEmail?: string;
  actualShipping?: number;
  returnFreight?: number;
  collectionCost?: number;
  history: OrderEvent[];
};

export type { CustomerOrder, CustomerStep } from "@/lib/order-customer";
export {
  customerMessage,
  customerPayLine,
  customerProgressNote,
  customerSizeHoldNote,
  customerStatusNote,
  customerSteps,
  orderWhatsAppText,
  payableTotalLabel,
  toCustomerOrder,
  validateBuyerNote,
  validateCustomerReason,
  whatsAppHref,
} from "@/lib/order-customer";

export type { OrderAction } from "@/lib/order-actions";
export {
  applyOrderAction,
  needsCustomerReason,
  ownerOnlyOrderIntent,
} from "@/lib/order-actions";
export {
  canEditDelivery,
  canEditLines,
  missingDepartmentNote,
  needsClosedDepartment,
  needsDepartment,
} from "@/lib/order-edit-gates";
export type { SizeGuide } from "@/lib/order-size";
export {
  confirmQueueNote,
  confirmSizeError,
  lineName,
  missingSizeNote,
  missingSizeQueueNote,
  needsSize,
  pendingSizeHoldPhrase,
  pendingSizeHolds,
  readyToConfirm,
} from "@/lib/order-size";
export type { CheckoutInput, DeliveryDraft } from "@/lib/order-checkout";
export {
  isStoreOrderId,
  nextOrderNumber,
  normalizeOrderNumber,
  normalizePhone,
  PENDING_PHONE_LIMIT,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateCheckout,
  validateDelivery,
  validateDepartment,
  validateDocument,
} from "@/lib/order-checkout";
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
  buyerNoteQueueNote,
  cancelledByCustomer,
  customerMissingReasonNote,
  needsBuyerNoteReview,
  needsCustomerNotice,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
} from "@/lib/order-flags";
export type { AttentionRow } from "@/lib/order-attention";
export {
  attentionCostAside,
  attentionQueueIsOwnerMoney,
  attentionQueues,
} from "@/lib/order-attention";
export type { CloseBasis, OrderSpan, ProductResult, ProductSource, SizeCount } from "@/lib/order-close";
export {
  closePhrase,
  closeSpanPhrase,
  ordersInSpan,
  orderTouchedInSpan,
  periodPhrase,
  resultsByProduct,
  spanPhrase,
  storeOrdersInPeriod,
  summarizeStoreOrders,
  widerPeriodWithResults,
} from "@/lib/order-close";
export {
  catalogDriftText,
  outsideCostCopyNote,
  periodCostShiftNote,
  skuCostGroupNote,
  skuCostGroups,
  skuCostPreviewNote,
} from "@/lib/order-sku-cost";
export {
  customerDeliveryPreviewText,
  dispatchSheetOrders,
  dispatchSheetText,
  dropiHandoffText,
  orderTotal,
} from "@/lib/order-copy";
export {
  attentionRowCopyText,
  attentionSheetText,
  closeSheetText,
} from "@/lib/order-sheets";
export type { LineEdit, SizeCatalog } from "@/lib/order-line-edits";
export {
  actionsFor,
  samePhoneMatches,
  validateInternalNote,
  validateLineEdits,
  validateProviderRef,
} from "@/lib/order-line-edits";
export {
  attentionQueueOpensSync,
  attentionQueueOrderHref,
  ORDER_DETAIL_SECTION_IDS,
  orderDetailSectionHref,
  orderFocusHref,
  orderFocusId,
  SYNC_SECTION_IDS,
  syncFocusHref,
  syncSectionHref,
  type OrderDetailSectionId,
  type SyncSectionId,
} from "@/lib/order-nav";
export {
  awaitsDropiNumber,
  canNoteDropiNumber,
  dispatchQueueNote,
  dropiCopyHint,
  dropiNumberHint,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  needsLateDropiNumber,
  normalizeProviderRef,
  prepareDropiError,
  prepareQueueNote,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  readyToResolve,
  resolveIncidenceError,
} from "@/lib/order-dropi-gates";
