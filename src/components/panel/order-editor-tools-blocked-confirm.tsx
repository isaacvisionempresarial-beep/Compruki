import { customerMessage, type StoreOrder } from "@/lib/store-order";

export function OrderEditorToolsBlockedConfirm({
  order,
  confirmBlocked,
}: {
  order: StoreOrder;
  confirmBlocked: string | null;
}) {
  if (!confirmBlocked) return null;
  return (
    <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
      «Confirmar pedido» sigue bloqueado. {confirmBlocked} Confirmar no cambia el total guardado. Si más
      adelante anotas esa elección y usas el botón, el mensaje para el cliente queda así.
      <span className="mt-1 block font-normal text-muted">
        {customerMessage({ ...order, status: "confirmado" })}
      </span>
    </p>
  );
}
