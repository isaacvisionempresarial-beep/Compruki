import { CheckoutPaymentMethodAccept } from "@/components/store/checkout-payment-method-accept";

export function CheckoutPaymentMethod({
  accepted,
  setAccepted,
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
}) {
  return (
    <>
      <fieldset className="mt-3 space-y-2">
        <legend className="sr-only">Cómo se paga</legend>
        <label className="flex items-start gap-3 rounded-[10px] border border-accent bg-accent-tint px-3 py-2 text-sm">
          <input type="radio" name="payment" value="contra_entrega" defaultChecked title="Marcarlo no cobra." className="mt-1" />
          <span>
            <span className="block font-semibold">Efectivo contra entrega</span>
            <span className="text-muted">Pagas el precio publicado cuando los recibes. Marcarlo no cobra.</span>
          </span>
        </label>
        <p className="rounded-[10px] border border-line bg-subtle px-3 py-2 text-sm text-muted">
          Transferencia y tarjeta todavía no están conectadas. No es un pago.
        </p>
      </fieldset>
      <CheckoutPaymentMethodAccept accepted={accepted} setAccepted={setAccepted} />
    </>
  );
}
