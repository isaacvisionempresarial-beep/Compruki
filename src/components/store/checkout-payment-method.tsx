import { CheckoutPaymentMethodAccept } from "@/components/store/checkout-payment-method-accept";
import { CheckoutPaymentMethodOptions } from "@/components/store/checkout-payment-method-options";

export function CheckoutPaymentMethod({ accepted, setAccepted }: { accepted: boolean; setAccepted: (value: boolean) => void }) {
  return (
    <>
      <CheckoutPaymentMethodOptions />
      <CheckoutPaymentMethodAccept accepted={accepted} setAccepted={setAccepted} />
    </>
  ); }
