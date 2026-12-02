"use client";

import { panelPushEnableButtonClassName, panelPushEnableButtonTitle, panelPushEnableLabel } from "@/components/panel/panel-push-enable-derived";
import type { usePanelPushEnable } from "@/components/panel/panel-push-enable-state";

type State = ReturnType<typeof usePanelPushEnable>;

export function PanelPushEnableBody({ compact, status, hint, toggle }: State & { compact: boolean }) {
  return (
    <div className={compact ? "contents" : "space-y-2"}>
      <button type="button" disabled={status === "loading" || status === "busy"} onClick={() => void toggle()}
        aria-pressed={status === "on"} title={panelPushEnableButtonTitle(status)} className={panelPushEnableButtonClassName(compact, status)}>{panelPushEnableLabel(status, compact)}</button>
      {!compact && hint ? <p className="text-sm text-muted">{hint}</p> : null}
      {!compact && status === "on" ? <p className="text-sm text-muted">Este dispositivo recibirá WhatsApp entrante, pedidos nuevos e incidencias.</p> : null}
    </div>
  );
}
