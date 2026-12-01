import { actionsFor, applyOrderAction, customerMessage, type StoreOrder } from "@/lib/store-order";

export type ListedAction = ReturnType<typeof actionsFor>[number];

export function OrderEditorToolsPreviewItem({ order, item }: { order: StoreOrder; item: ListedAction }) {
  const next = applyOrderAction(order, item.id);
  if (!next.order) return null;
  const previewOrder = item.id === "resolver" ? next.order : { ...next.order, customerReason: undefined };
  return (
    <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
      Si usas «{item.label}», el mensaje para el cliente queda así. El total guardado no cambia.
      <span className="mt-1 block font-normal text-muted">{customerMessage(previewOrder)}</span>
    </p>
  );
}
