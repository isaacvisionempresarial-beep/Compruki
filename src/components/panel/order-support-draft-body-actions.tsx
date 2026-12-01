"use client";

import { OrderSupportDraftBodyActionsFeedback } from "@/components/panel/order-support-draft-body-actions-feedback";
import type { OrderSupportDraftBodyActionsProps } from "@/components/panel/order-support-draft-body-actions-props";

export function OrderSupportDraftBodyActions({
  copied,
  waHref,
  onCopyNote,
}: OrderSupportDraftBodyActionsProps) {
  return (
    <>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no envía el mensaje."
          onClick={onCopyNote}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Aviso copiado" : "Copiar aviso"}
        </button>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp con el aviso. Compruki no envía ni resuelve."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </nav>
      <OrderSupportDraftBodyActionsFeedback copied={copied} waHref={waHref} />
    </>
  );
}