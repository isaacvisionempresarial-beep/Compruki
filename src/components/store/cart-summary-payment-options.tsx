"use client";

import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { prepaidDiscountLabel } from "@/lib/prepaid-payment-math";
import { formatCop } from "@/lib/format";

export function CartSummaryPaymentOptions({
  prepaid,
  paymentMethod,
  setPaymentMethod,
  prepaidDiscount,
}: {
  prepaid: PrepaidPaymentSettings;
  paymentMethod: CheckoutPaymentMethod;
  setPaymentMethod: (value: CheckoutPaymentMethod) => void;
  prepaidDiscount: number;
}) {
  if (!prepaid.enabled) return null;
  const label = prepaidDiscountLabel(prepaid);
  const optionClass = (active: boolean) =>
    `flex cursor-pointer items-start gap-3 rounded-[16px] border px-3.5 py-3 text-sm transition-colors ${
      active ? "border-accent bg-accent-tint" : "border-line bg-subtle hover:border-accent/35"
    }`;
  return (
    <fieldset className="space-y-2">
      <legend className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Cómo quieres pagar
      </legend>
      <label className={optionClass(paymentMethod === "contra_entrega")}>
        <input
          type="radio"
          name="cart-payment"
          value="contra_entrega"
          checked={paymentMethod === "contra_entrega"}
          onChange={() => setPaymentMethod("contra_entrega")}
          className="mt-1"
        />
        <span>
          <span className="block font-semibold text-ink">Al recibir</span>
          <span className="mt-0.5 block text-xs leading-4 text-muted">
            Efectivo contra entrega
          </span>
        </span>
      </label>
      <label className={optionClass(paymentMethod === "prepago")}>
        <input
          type="radio"
          name="cart-payment"
          value="prepago"
          checked={paymentMethod === "prepago"}
          onChange={() => setPaymentMethod("prepago")}
          className="mt-1"
        />
        <span>
          <span className="block font-semibold text-ink">Pagar anticipado</span>
          <span className="mt-0.5 block text-xs leading-4 text-muted">
            {label}
            {prepaidDiscount > 0 ? ` · ahorras ${formatCop(prepaidDiscount)}` : ""}
          </span>
        </span>
      </label>
    </fieldset>
  );
}
