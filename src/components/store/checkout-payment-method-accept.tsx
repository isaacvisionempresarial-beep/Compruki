import { CheckoutPaymentMethodAcceptNav } from "@/components/store/checkout-payment-method-accept-nav";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CheckoutPaymentMethodAccept({
  accepted,
  setAccepted,
  paymentMethod = "contra_entrega",
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  const prepago = paymentMethod === "prepago";
  return (
    <>
      <div className="mt-2 flex items-start gap-3 text-sm leading-5">
        <input
          id="accepted"
          type="checkbox"
          name="accepted"
          checked={accepted}
          className="mt-1 h-4 w-4"
          required
          onChange={(event) => setAccepted(event.target.checked)}
        />
        <p>
          <label htmlFor="accepted">
            {prepago
              ? "Acepto las condiciones: el envío está incluido en el precio publicado y, al pagar anticipado, aplicará el descuento mostrado. El cobro en línea se habilitará enseguida."
              : "Acepto las condiciones: el pedido queda pendiente, el envío está incluido en el precio publicado y pago ese total al recibir."}
          </label>
        </p>
      </div>
      <CheckoutPaymentMethodAcceptNav />
    </>
  );
}
