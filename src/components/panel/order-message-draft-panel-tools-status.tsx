"use client";

import type { OrderMessageDraftPanelToolsProps } from "@/components/panel/order-message-draft-panel-tools-props";

export function OrderMessageDraftPanelToolsStatus({
  copied,
  waHref,
}: Pick<OrderMessageDraftPanelToolsProps, "copied" | "waHref">) {
  return (
    <>
      {!waHref ? (
        <p className="mt-1 text-xs text-muted">
          Sin celular válido (10 dígitos que empiecen en 3) no se arma el enlace de WhatsApp.
        </p>
      ) : null}
      {copied === "ok" ? (
        <p role="status" className="mt-1 text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="mt-1 text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </>
  );
}
