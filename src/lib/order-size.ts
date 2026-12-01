/** Talla/tamaño pendiente y bloqueo de confirmación. */
export { type SizeGuide, needsSize, readyToConfirm } from "@/lib/order-size-gaps";
export { confirmSizeError, missingSizeNote, missingSizeQueueNote } from "@/lib/order-size-notes";
export {
  confirmQueueNote,
  lineName,
  pendingSizeHoldPhrase,
  pendingSizeHolds,
} from "@/lib/order-size-queue";