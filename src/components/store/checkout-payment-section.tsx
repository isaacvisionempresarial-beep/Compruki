import Link from "next/link";
import { formatCop } from "@/lib/format";
import type { PlaceOrderState } from "@/server/store-actions";

export function CheckoutPaymentSection({
  accepted,
  setAccepted,
  state,
  handoff,
  total,
  pending,
  canConfirm,
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
  state: PlaceOrderState;
  handoff: string | null;
  total: number;
  pending: boolean;
  canConfirm: boolean;
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pago-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <h2 id="pago-titulo" className="mt-0.5 text-sm font-semibold">
        Cómo se paga
      </h2>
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

      {state.error ? (
        <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}

      {handoff ? (
        <details className="mt-3">
          <summary className="cursor-pointer" title="Abrirla no confirma el pedido ni cobra.">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa del texto de entrega</span>
          </summary>
          <p className="mt-1 text-xs leading-5 text-muted">Abrirla no confirma el pedido ni cobra.</p>
          <p className="mt-2 text-sm leading-5 text-ink">
            Si confirmas, el pedido queda pendiente por {formatCop(total)}. Nadie cobra aquí.
            <span className="mt-1 block font-normal whitespace-pre-wrap text-muted">{handoff}</span>
          </p>
        </details>
      ) : (
        <p className="mt-3 text-xs leading-5 text-muted">
          Completa los datos y acepta las condiciones. Sin eso el botón queda bloqueado. Nadie cobra aquí.
        </p>
      )}

      <p className="mt-3 text-xs leading-5 text-muted">
        Si este mismo pedido ya está pendiente, no se crea otro. Un celular puede dejar hasta 3 pendientes a la vez. Muchos intentos seguidos desde el mismo lugar se detienen un rato y no crean otro. El total guardado no cambia.
      </p>
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Confirmar deja el pedido pendiente. Si ya existe o el celular ya tiene 3, no crea otro. Nadie cobra aquí."
          disabled={pending || !canConfirm}
          className={`inline-flex h-9 scroll-mb-24 sm:min-w-56 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Registrando…" : `Confirmar · pagas ${formatCop(total)} al recibir`}
        </button>
      </nav>
    </section>
  );
}