"use client";

import { OrderMessageDraftPanelBody } from "@/components/panel/order-message-draft-panel-body";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import { runCustomerDraftAction } from "@/server/order-agent-actions";

export function OrderMessageDraftPanel({
  orderNumber,
  phone = "",
  draft = null,
  policyError = null,
  enabled = true,
}: {
  orderNumber: string;
  phone?: string;
  draft?: CustomerMessageDraft | null;
  policyError?: string | null;
  enabled?: boolean;
}) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-mensaje">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Mensaje</p>
      <h2 id="pedido-mensaje" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        AG-07 · borrador para el cliente
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Arma un texto para copiar o abrir en WhatsApp a mano. Compruki no envía el mensaje ni cambia el pedido.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          AG-07 está apagado. Actívalo en Presupuesto y activación (Centro de agentes).
        </p>
      ) : null}
      {policyError ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {policyError}
        </p>
      ) : null}

      <form action={runCustomerDraftAction} className="mt-2">
        <input type="hidden" name="orderNumber" value={orderNumber} />
        <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="submit"
            title="Generarlo no envía el mensaje."
            disabled={!enabled}
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
          >
            Generar borrador
          </button>
        </nav>
      </form>

      {draft ? <OrderMessageDraftPanelBody draft={draft} phone={phone} /> : null}
    </section>
  );
}