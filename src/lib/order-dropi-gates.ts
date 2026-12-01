/** Reglas de número Dropi / preparación (Dropi en pausa: anotación manual). */
export {
  awaitsDropiNumber,
  canNoteDropiNumber,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  normalizeProviderRef,
} from "@/lib/order-dropi-gates-status";

export {
  dispatchQueueNote,
  needsLateDropiNumber,
  prepareDropiError,
  prepareQueueNote,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  readyToResolve,
  resolveIncidenceError,
} from "@/lib/order-dropi-gates-ready";

export { dropiCopyHint, dropiNumberHint } from "@/lib/order-dropi-gates-hints";
