import Link from "next/link";

export function CheckoutPaymentMethodAccept({
  accepted,
  setAccepted,
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
}) {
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
          title="Marcarla no confirma el pedido ni cobra."
          onChange={(event) => setAccepted(event.target.checked)}
        />
        <p>
          <label htmlFor="accepted">
            Acepto las condiciones: el pedido queda pendiente, el envío se acuerda antes de despachar y pago el precio
            publicado al recibir.
          </label>
        </p>
      </div>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link href="/tienda/condiciones" title="Leerlas no confirma el pedido ni cobra." className="inline-flex h-9 scroll-mb-24 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Leer condiciones
        </Link>
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">Leerlas no confirma el pedido ni cobra.</p>
    </>
  );
}
