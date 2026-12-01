import { formatCop } from "@/lib/format";
import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutPaymentConfirmTools } from "@/components/store/checkout-payment-confirm-tools";

export function CheckoutPaymentConfirm({
  state,
  handoff,
  total,
  pending,
  canConfirm,
}: {
  state: PlaceOrderState;
  handoff: string | null;
  total: number;
  pending: boolean;
  canConfirm: boolean;
}) {
  return (
    <>
      {state.error ? (
        <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}

      {handoff ? (
        <details className="mt-3">
          <summary className="cursor-pointer" title="Abrirla no confirma el pedido ni cobra.">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa del texto de entrega</span>
          </summary>
          <p className="mt-1 text-xs leading-5 text-muted">Abrirla no confirma el pedido ni cobra.</p>
          <p className="mt-2 text-sm leading-5 text-ink">
            Si confirmas, el pedido queda pendiente por {formatCop(total)}. Nadie cobra aquí.
            <span className="mt-1 block font-normal whitespace-pre-wrap text-muted">{handoff}</span>
          </p>
        </details>
      ) : (
        <p className="mt-3 text-xs leading-5 text-muted">
          Completa los datos y acepta las condiciones. Sin eso el botón queda bloqueado. Nadie cobra aquí.
        </p>
      )}

      <p className="mt-3 text-xs leading-5 text-muted">
        Si este mismo pedido ya está pendiente, no se crea otro. Un celular puede dejar hasta 3 pendientes a la vez. Muchos intentos seguidos desde el mismo lugar se detienen un rato y no crean otro. El total guardado no cambia.
      </p>
      <CheckoutPaymentConfirmTools pending={pending} canConfirm={canConfirm} total={total} />
    </>
  );
}
