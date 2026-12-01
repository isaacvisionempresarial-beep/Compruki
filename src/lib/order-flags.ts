/** Banderas de incidencia, devolución, aviso y lectura del comprador. */
export type { FlagEvent } from "@/lib/order-flags-core";
export {
  cancelledByCustomer,
  customerMissingReasonNote,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
} from "@/lib/order-flags-core";
export {
  buyerNoteQueueNote,
  needsBuyerNoteReview,
  needsCustomerNotice,
} from "@/lib/order-flags-notice";
