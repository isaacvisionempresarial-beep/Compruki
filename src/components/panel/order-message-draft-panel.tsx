"use client";

import { OrderMessageDraftPanelBody } from "@/components/panel/order-message-draft-panel-body";
import { OrderMessageDraftPanelForm } from "@/components/panel/order-message-draft-panel-form";
import type { OrderMessageDraftPanelProps } from "@/components/panel/order-message-draft-panel-props";

export function OrderMessageDraftPanel({
  orderNumber,
  phone = "",
  draft = null,
  policyError = null,
  enabled = true,
}: OrderMessageDraftPanelProps) {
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
      <OrderMessageDraftPanelForm orderNumber={orderNumber} enabled={enabled} />
      {draft ? <OrderMessageDraftPanelBody draft={draft} phone={phone} /> : null}
    </section>
  );
}
