"use client";

import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { prepaidDiscountLabel } from "@/lib/prepaid-payment-math";
import { CheckoutPaymentGatewayButtons } from "@/components/store/checkout-payment-gateway-buttons";

export function CheckoutPaymentMethodOptions({
  prepaid,
  paymentMethod,
  setPaymentMethod,
}: {
  prepaid: PrepaidPaymentSettings;
  paymentMethod: CheckoutPaymentMethod;
  setPaymentMethod: (value: CheckoutPaymentMethod) => void;
}) {
  const prepaidLabel = prepaidDiscountLabel(prepaid);
  return (
    <fieldset className="mt-3 space-y-2">
      <legend className="sr-only">Cómo se paga</legend>
      <label
        className={`flex items-start gap-3 rounded-[16px] border px-4 py-3 text-sm ${
          paymentMethod === "contra_entrega"
            ? "border-accent bg-accent-tint"
            : "border-line bg-card"
        }`}
      >
        <input
          type="radio"
          name="payment"
          value="contra_entrega"
          checked={paymentMethod === "contra_entrega"}
          onChange={() => setPaymentMethod("contra_entrega")}
          className="mt-1"
        />
        <span>
          <span className="block font-semibold">Efectivo contra entrega</span>
          <span className="text-muted">Pagas el precio publicado cuando recibes tu pedido.</span>
        </span>
      </label>
      {prepaid.enabled ? (
        <label
          className={`flex items-start gap-3 rounded-[16px] border px-4 py-3 text-sm ${
            paymentMethod === "prepago" ? "border-accent bg-accent-tint" : "border-line bg-card"
          }`}
        >
          <input
            type="radio"
            name="payment"
            value="prepago"
            checked={paymentMethod === "prepago"}
            onChange={() => setPaymentMethod("prepago")}
            className="mt-1"
          />
          <span>
            <span className="block font-semibold">Pagar anticipado</span>
            <span className="text-muted">
              {prepaidLabel
                ? `${prepaidLabel} (sobre el precio menos el flete interno). El monto exacto se ve en el resumen.`
                : "Pagas ahora en línea antes del envío."}
            </span>
          </span>
        </label>
      ) : (
        <p className="rounded-[16px] border border-line bg-subtle px-4 py-3 text-sm text-muted">
          Transferencia y tarjeta todavía no están habilitadas.
        </p>
      )}
      {prepaid.enabled && paymentMethod === "prepago" ? <CheckoutPaymentGatewayButtons /> : null}
    </fieldset>
  );
}
