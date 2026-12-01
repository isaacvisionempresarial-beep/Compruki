import { FormTools } from "@/components/panel/order-panel-forms";
import { prepareDropiError, type StoreOrder } from "@/lib/store-order";

const blockedButtonClass =
  "inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted";

function BlockedToolButton({ label }: { label: string }) {
  return (
    <button type="button" disabled title="Sigue bloqueado. No cobra ni cambia el total guardado." className={blockedButtonClass}>
      {label}
    </button>
  );
}

export function OrderEditorToolsBlockedTools({
  order,
  confirmBlocked,
  resolveBlocked,
}: {
  order: StoreOrder;
  confirmBlocked: string | null;
  resolveBlocked: string | null;
}) {
  return (
    <FormTools className="mt-2">
      {confirmBlocked ? <BlockedToolButton label="Confirmar pedido" /> : null}
      {prepareDropiError(order) ? <BlockedToolButton label="Pasar a preparación" /> : null}
      {resolveBlocked ? <BlockedToolButton label="Resolver incidencia" /> : null}
    </FormTools>
  );
}