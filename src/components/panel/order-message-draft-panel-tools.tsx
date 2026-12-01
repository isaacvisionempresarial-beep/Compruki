"use client";

import { OrderMessageDraftPanelToolsStatus } from "@/components/panel/order-message-draft-panel-tools-status";
import type { OrderMessageDraftPanelToolsProps } from "@/components/panel/order-message-draft-panel-tools-props";

export function OrderMessageDraftPanelTools({ copied, waHref, onCopy }: OrderMessageDraftPanelToolsProps) {
  return (
    <>
      <nav aria-label="Herramientas" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no envía el mensaje."
          onClick={onCopy}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Copiado" : "Copiar borrador"}
        </button>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp con el texto. Compruki no envía."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </nav>
      <OrderMessageDraftPanelToolsStatus copied={copied} waHref={waHref} />
    </>
  );
}