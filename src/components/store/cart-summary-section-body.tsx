import Link from "next/link";
import { CartSummarySectionActions } from "@/components/store/cart-summary-section-actions";
import { CartSummarySectionNote } from "@/components/store/cart-summary-section-note";
import { CartSummaryPaymentOptions } from "@/components/store/cart-summary-payment-options";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

type Props = {
  rowCount: number;
  canContinue: boolean;
  blockedHint: string;
  buyerName?: string | null;
  prepaid?: PrepaidPaymentSettings;
  paymentMethod?: CheckoutPaymentMethod;
  setPaymentMethod?: (value: CheckoutPaymentMethod) => void;
  prepaidDiscount?: number;
};

export function CartSummarySectionBody({
  rowCount,
  canContinue,
  blockedHint,
  buyerName,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  paymentMethod = "contra_entrega",
  setPaymentMethod,
  prepaidDiscount = 0,
}: Props) {
  return (
    <div className="space-y-4 px-5 py-4">
      {prepaid.enabled && setPaymentMethod ? (
        <CartSummaryPaymentOptions
          prepaid={prepaid}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          prepaidDiscount={prepaidDiscount}
        />
      ) : null}
      <div className="space-y-2">
        <CartSummarySectionActions
          canContinue={canContinue}
          rowCount={rowCount}
          blockedHint={blockedHint}
          paymentMethod={paymentMethod}
        />
        <CartSummarySectionNote rowCount={rowCount} buyerName={buyerName} />
        <Link
          href="/tienda"
          title="Seguir viendo no cambia precios ni crea pedido."
          className="inline-flex text-xs font-semibold text-accent-strong hover:underline"
        >
          Seguir mirando la tienda
        </Link>
      </div>
    </div>
  );
}
