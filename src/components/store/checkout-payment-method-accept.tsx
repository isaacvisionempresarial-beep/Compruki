import { CheckoutPaymentMethodAcceptNav } from "@/components/store/checkout-payment-method-accept-nav";
export function CheckoutPaymentMethodAccept({ accepted, setAccepted }: { accepted: boolean; setAccepted: (value: boolean) => void }) {
  return (
    <>
      <div className="mt-2 flex items-start gap-3 text-sm leading-5">
        <input id="accepted" type="checkbox" name="accepted" checked={accepted} className="mt-1 h-4 w-4" required title="Marcarla no confirma el pedido ni cobra." onChange={(event) => setAccepted(event.target.checked)} />
        <p><label htmlFor="accepted">Acepto las condiciones: el pedido queda pendiente, el envío se acuerda antes de despachar y pago el precio publicado al recibir.</label></p>
      </div>
      <CheckoutPaymentMethodAcceptNav />
      <p className="mt-2 text-xs leading-5 text-muted">Leerlas no confirma el pedido ni cobra.</p>
    </>
  );
}
