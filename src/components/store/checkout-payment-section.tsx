import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutPaymentConfirm } from "@/components/store/checkout-payment-confirm";
import { CheckoutPaymentMethod } from "@/components/store/checkout-payment-method";

export function CheckoutPaymentSection({
  accepted,
  setAccepted,
  state,
  handoff,
  total,
  pending,
  canConfirm,
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
  state: PlaceOrderState;
  handoff: string | null;
  total: number;
  pending: boolean;
  canConfirm: boolean;
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pago-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <h2 id="pago-titulo" className="mt-0.5 text-sm font-semibold">
        Cómo se paga
      </h2>
      <CheckoutPaymentMethod accepted={accepted} setAccepted={setAccepted} />
      <CheckoutPaymentConfirm
        state={state}
        handoff={handoff}
        total={total}
        pending={pending}
        canConfirm={canConfirm}
      />
    </section>
  );
}
