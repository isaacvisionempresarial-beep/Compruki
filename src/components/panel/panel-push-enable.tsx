"use client";

import { PanelPushEnableUnsupported } from "@/components/panel/panel-push-enable-unsupported";
import { usePanelPushEnable } from "@/components/panel/panel-push-enable-state";

/** Activa/desactiva Web Push para el miembro del panel (este dispositivo). */
export function PanelPushEnable({ compact = false }: { compact?: boolean }) {
  const { status, hint, toggle } = usePanelPushEnable();

  if (status === "unsupported") {
    return <PanelPushEnableUnsupported compact={compact} />;
  }

  const label =
    status === "loading" || status === "busy"
      ? "Avisos…"
      : status === "on"
        ? compact
          ? "Avisos on"
          : "Desactivar avisos push"
        : compact
          ? "Avisos"
          : "Activar avisos push";

  return (
    <div className={compact ? "contents" : "space-y-2"}>
      <button
        type="button"
        disabled={status === "loading" || status === "busy"}
        onClick={() => void toggle()}
        aria-pressed={status === "on"}
        title={
          status === "on"
            ? "Desactivar avisos push en este dispositivo"
            : "Recibir avisos aunque el panel esté cerrado (WhatsApp, pedidos, incidencias)"
        }
        className={
          compact
            ? status === "on"
              ? "inline-flex h-9 items-center rounded-[10px] border border-accent bg-card px-2.5 text-sm font-semibold text-accent-strong hover:bg-subtle disabled:opacity-50"
              : "inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-2.5 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-50"
            : "inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-50"
        }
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