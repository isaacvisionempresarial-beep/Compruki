import Link from "next/link";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CartSummarySectionActions({
  canContinue,
  rowCount,
  blockedHint,
  paymentMethod = "contra_entrega",
}: {
  canContinue: boolean;
  rowCount: number;
  blockedHint: string;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  const prepago = paymentMethod === "prepago";
  const href = prepago ? "/tienda/pagar?pago=prepago" : "/tienda/pagar";
  const continueText = prepago ? "Continuar · pagar anticipado" : "Continuar · pagas al recibir";
  if (canContinue) {
    return (
      <Link
        href={href}
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-4 text-sm font-bold text-primary-dark shadow-[0_12px_28px_-16px_rgb(37_199_165/0.95)] transition-transform hover:-translate-y-0.5"
      >
        {continueText}
      </Link>
    );
  }
  if (rowCount > 0) {
    return (
      <>
        <button
          type="button"
          disabled
          className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-accent px-4 text-sm font-bold text-primary-dark opacity-55"
        >
          {continueText}
        </button>
        <p className="text-sm leading-5 text-coral-strong">{blockedHint}</p>
      </>
    );
  }
  return (
    <Link
      href="/tienda"
      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-on-dark"
    >
      Ver productos
    </Link>
  );
}
