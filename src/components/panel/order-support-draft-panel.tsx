"use client";

import { OrderSupportDraftBody } from "@/components/panel/order-support-draft-body";
import { OrderSupportDraftPanelForm } from "@/components/panel/order-support-draft-panel-form";
import type { OrderSupportDraftPanelProps } from "@/components/panel/order-support-draft-panel-props";

export function OrderSupportDraftPanel({
  orderNumber,
  phone = "",
  draft = null,
  policyError = null,
  enabled = true,
}: OrderSupportDraftPanelProps) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-posventa">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Posventa</p>
      <h2 id="pedido-posventa" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        AG-09 · borrador de resolución
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Pasos internos y aviso al cliente (copiar o Abrir WhatsApp a mano). No resuelve la incidencia ni envía solo.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          AG-09 está apagado. Actívalo en Presupuesto y activación (Centro de agentes).
        </p>
      ) : null}
      {policyError ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {policyError}
        </p>
      ) : null}
      <OrderSupportDraftPanelForm orderNumber={orderNumber} enabled={enabled} />
      {draft ? <OrderSupportDraftBody draft={draft} phone={phone} /> : null}
    </section>
  );
}
