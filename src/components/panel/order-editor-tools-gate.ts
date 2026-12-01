import {
  actionsFor,
  confirmSizeError,
  prepareDropiError,
  resolveIncidenceError,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function orderEditorToolsGate(order: StoreOrder, sizeGuides: SizeGuide[]) {
  const actions = actionsFor(order, sizeGuides);
  const confirmBlocked = order.status === "pendiente_confirmacion" ? confirmSizeError(order, sizeGuides) : null;
  const resolveBlocked = resolveIncidenceError(order);
  const hasTools = actions.length > 0 || prepareDropiError(order) || resolveBlocked || confirmBlocked;
  return { actions, confirmBlocked, resolveBlocked, hasTools };
}