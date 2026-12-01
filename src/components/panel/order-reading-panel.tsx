import { OrderReadingPanelForm } from "@/components/panel/order-reading-panel-form";
import { OrderReadingPanelResult } from "@/components/panel/order-reading-panel-result";
import type { OrderReadingPanelProps } from "@/components/panel/order-reading-panel-props";

export function OrderReadingPanel({
  orderNumber,
  reading = null,
  policyError = null,
  enabled = true,
}: OrderReadingPanelProps) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-lectura">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lectura</p>
      <h2 id="pedido-lectura" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        AG-06 · lectura del pedido
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Resume el estado con datos locales; si OpenAI responde, añade lectura corta. No cambia el pedido.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          AG-06 está apagado. Actívalo en Presupuesto y activación (Centro de agentes).
        </p>
      ) : null}
      {policyError ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {policyError}
        </p>
      ) : null}
      <OrderReadingPanelForm orderNumber={orderNumber} enabled={enabled} />
      {reading ? <OrderReadingPanelResult reading={reading} /> : null}
    </section>
  );
}