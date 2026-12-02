import type { ComponentProps } from "react";
import { CheckoutPaymentConfirm } from "@/components/store/checkout-payment-confirm";
import { CheckoutPaymentMethod } from "@/components/store/checkout-payment-method";
export function CheckoutPaymentSection(props: ComponentProps<typeof CheckoutPaymentConfirm> & ComponentProps<typeof CheckoutPaymentMethod>) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pago-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <h2 id="pago-titulo" className="mt-0.5 text-sm font-semibold">Cómo se paga</h2>
      <CheckoutPaymentMethod accepted={props.accepted} setAccepted={props.setAccepted} />
      <CheckoutPaymentConfirm state={props.state} handoff={props.handoff} total={props.total} pending={props.pending} canConfirm={props.canConfirm} />
    </section>
  );
}
