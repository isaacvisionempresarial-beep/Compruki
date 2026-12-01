import { customerMessage, prepareDropiError, type StoreOrder } from "@/lib/store-order";

export function OrderEditorToolsBlockedResolve({
  order,
  resolveBlocked,
}: {
  order: StoreOrder;
  resolveBlocked: string | null;
}) {
  if (!resolveBlocked) return null;
  return (
    <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
      «Resolver incidencia» sigue bloqueado. {resolveBlocked} El total guardado no cambia. Si más adelante
      guardas un motivo y usas el botón, el pedido vuelve a confirmado.
      {prepareDropiError({ ...order, status: "confirmado" })
        ? " «Pasar a preparación» seguiría bloqueado hasta anotar un número a mano."
        : ""}{" "}
      El mensaje para el cliente deja de hablar de la incidencia y queda así.
      <span className="mt-1 block font-normal text-muted">
        {customerMessage({ ...order, status: "confirmado" })}
      </span>
    </p>
  );
}
