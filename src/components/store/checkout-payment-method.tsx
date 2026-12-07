import { CheckoutPaymentMethodAccept } from "@/components/store/checkout-payment-method-accept";
import { CheckoutPaymentMethodOptions } from "@/components/store/checkout-payment-method-options";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

export function CheckoutPaymentMethod({
  accepted,
  setAccepted,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  paymentMethod,
  setPaymentMethod,
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
  prepaid?: PrepaidPaymentSettings;
  paymentMethod: CheckoutPaymentMethod;
  setPaymentMethod: (value: CheckoutPaymentMethod) => void;
}) {
  return (
    <>
      <CheckoutPaymentMethodOptions
        prepaid={prepaid}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
      />
      <CheckoutPaymentMethodAccept
        accepted={accepted}
        setAccepted={setAccepted}
        paymentMethod={paymentMethod}
      />
    </>
  );
}
