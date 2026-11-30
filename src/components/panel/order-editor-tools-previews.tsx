import { actionsFor, applyOrderAction, customerMessage, needsCustomerReason, type StoreOrder } from "@/lib/store-order";

type ListedAction = ReturnType<typeof actionsFor>[number];

export function OrderEditorToolsPreviews({
  order,
  actions,
}: {
  order: StoreOrder;
  actions: ListedAction[];
}) {
  const simple = actions.filter((item) => !needsCustomerReason(item.id));
  if (simple.length === 0) return null;

  return (
    <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <span className="mt-0.5 block text-sm font-semibold text-muted">Si más adelante… mensaje al cliente</span>
      </summary>
      {simple.map((item) => {
        const next = applyOrderAction(order, item.id);
        if (!next.order) return null;
        const previewOrder =
          item.id === "resolver" ? next.order : { ...next.order, customerReason: undefined };
        return (
          <p key={`aviso-${item.id}`} className="mt-3 max-w-xl text-sm leading-5 text-ink">
            Si usas «{item.label}», el mensaje para el cliente queda así. El total guardado no cambia.
            <span className="mt-1 block font-normal text-muted">{customerMessage(previewOrder)}</span>
          </p>
        );
      })}
    </details>
  );
}