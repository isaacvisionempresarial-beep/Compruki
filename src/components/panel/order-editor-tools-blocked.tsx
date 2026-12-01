import { FormTools } from "@/components/panel/order-panel-forms";
import { OrderEditorToolsBlockedNotices } from "@/components/panel/order-editor-tools-blocked-notices";
import { prepareDropiError, type StoreOrder } from "@/lib/store-order";

export function OrderEditorToolsBlocked({
  order,
  confirmBlocked,
  resolveBlocked,
}: {
  order: StoreOrder;
  confirmBlocked: string | null;
  resolveBlocked: string | null;
}) {
  if (!confirmBlocked && !prepareDropiError(order) && !resolveBlocked) return null;

  return (
    <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueo</span>
        <span className="mt-0.5 block text-sm font-semibold text-muted">Herramientas bloqueadas y mensaje al cliente</span>
      </summary>
      <FormTools className="mt-2">
        {confirmBlocked ? (
          <button
            type="button"
            disabled
            title="Sigue bloqueado. No cobra ni cambia el total guardado."
            className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
          >
            Confirmar pedido
          </button>
        ) : null}
        {prepareDropiError(order) ? (
          <button
            type="button"
            disabled
            title="Sigue bloqueado. No cobra ni cambia el total guardado."
            className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
          >
            Pasar a preparación
          </button>
        ) : null}
        {resolveBlocked ? (
          <button
            type="button"
            disabled
            title="Sigue bloqueado. No cobra ni cambia el total guardado."
            className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
          >
            Resolver incidencia
          </button>
        ) : null}
      </FormTools>
      <OrderEditorToolsBlockedNotices
        order={order}
        confirmBlocked={confirmBlocked}
        resolveBlocked={resolveBlocked}
      />
    </details>
  );
}
