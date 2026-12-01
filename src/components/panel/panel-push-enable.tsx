"use client";

import { PanelPushEnableUnsupported } from "@/components/panel/panel-push-enable-unsupported";
import { usePanelPushEnable } from "@/components/panel/panel-push-enable-state";
import {
  panelPushEnableButtonClassName,
  panelPushEnableButtonTitle,
  panelPushEnableLabel,
} from "@/components/panel/panel-push-enable-derived";
import type { PanelPushEnableProps } from "@/components/panel/panel-push-enable-props";

/** Activa/desactiva Web Push para el miembro del panel (este dispositivo). */
export function PanelPushEnable({ compact = false }: PanelPushEnableProps) {
  const { status, hint, toggle } = usePanelPushEnable();

  if (status === "unsupported") {
    return <PanelPushEnableUnsupported compact={compact} />;
  }

  const label = panelPushEnableLabel(status, compact);

  return (
    <div className={compact ? "contents" : "space-y-2"}>
      <button
        type="button"
        disabled={status === "loading" || status === "busy"}
        onClick={() => void toggle()}
        aria-pressed={status === "on"}
        title={panelPushEnableButtonTitle(status)}
        className={panelPushEnableButtonClassName(compact, status)}
      >
        {label}
      </button>
      {!compact && hint ? <p className="text-sm text-muted">{hint}</p> : null}
      {!compact && status === "on" ? (
        <p className="text-sm text-muted">
          Este dispositivo recibirá WhatsApp entrante, pedidos nuevos e incidencias.
        </p>
      ) : null}
    </div>
  );
}