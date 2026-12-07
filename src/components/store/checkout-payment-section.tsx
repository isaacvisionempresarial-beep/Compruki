import type { ComponentProps } from "react";
import { CheckoutPaymentConfirm } from "@/components/store/checkout-payment-confirm";
import { CheckoutPaymentMethod } from "@/components/store/checkout-payment-method";

export function CheckoutPaymentSection(
  props: ComponentProps<typeof CheckoutPaymentConfirm> & ComponentProps<typeof CheckoutPaymentMethod>,
) {
  return (
    <section className="rounded-[24px] border border-line bg-card p-5" aria-labelledby="pago-titulo">
      <h2 id="pago-titulo" className="store-display text-xl font-semibold tracking-tight">
        2. Método de pago
      </h2>
      <CheckoutPaymentMethod
        accepted={props.accepted}
        setAccepted={props.setAccepted}
        prepaid={props.prepaid}
        paymentMethod={props.paymentMethod}
        setPaymentMethod={props.setPaymentMethod}
      />
      <CheckoutPaymentConfirm
        state={props.state}
        handoff={props.handoff}
        total={props.total}
        pending={props.pending}
        canConfirm={props.canConfirm}
        paymentMethod={props.paymentMethod}
      />
    </section>
  );
}
