import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutPaymentConfirmHandoff } from "@/components/store/checkout-payment-confirm-handoff";
import { CheckoutPaymentConfirmTools } from "@/components/store/checkout-payment-confirm-tools";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CheckoutPaymentConfirm({
  state,
  handoff,
  total,
  pending,
  canConfirm,
  paymentMethod = "contra_entrega",
}: {
  state: PlaceOrderState;
  handoff: string | null;
  total: number;
  pending: boolean;
  canConfirm: boolean;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  return (
    <>
      {state.error ? (
        <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {paymentMethod === "contra_entrega" ? (
        <CheckoutPaymentConfirmHandoff handoff={handoff} total={total} />
      ) : null}
      <p className="mt-3 text-xs leading-5 text-muted">
        Si este mismo pedido ya está pendiente, no se crea otro. Un celular puede dejar hasta 3
        pendientes a la vez. Muchos intentos seguidos desde el mismo lugar se detienen un rato y no
        crean otro. El total guardado no cambia.
      </p>
      <CheckoutPaymentConfirmTools
        pending={pending}
        canConfirm={canConfirm}
        total={total}
        paymentMethod={paymentMethod}
      />
    </>
  );
}
