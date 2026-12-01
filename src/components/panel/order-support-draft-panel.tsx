"use client";

import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { runSupportDraftAction } from "@/server/order-agent-actions";
import { OrderSupportDraftBody } from "@/components/panel/order-support-draft-body";

export function OrderSupportDraftPanel({
  orderNumber,
  phone = "",
  draft = null,
  policyError = null,
  enabled = true,
}: {
  orderNumber: string;
  phone?: string;
  draft?: SupportResolutionDraft | null;
  policyError?: string | null;
  enabled?: boolean;
}) {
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

      <form action={runSupportDraftAction} className="mt-2">
        <input type="hidden" name="orderNumber" value={orderNumber} />
        <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="submit"
            title="Generarlo no resuelve."
            disabled={!enabled}
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
          >
            Generar resolución
          </button>
        </nav>
      </form>

      {draft ? <OrderSupportDraftBody draft={draft} phone={phone} /> : null}
    </section>
  );
}