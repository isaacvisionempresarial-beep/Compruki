"use client";

import { useEffect, useState } from "react";
import {
  panelPushIsSubscribed,
  panelPushSupported,
  subscribePanelPush,
  unsubscribePanelPush,
} from "@/lib/panel-push";

type Status = "loading" | "unsupported" | "off" | "on" | "busy" | "error";

/** Activa/desactiva Web Push para el miembro del panel (este dispositivo). */
export function PanelPushEnable({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("loading");
  const [hint, setHint] = useState("");

  useEffect(() => {
    if (!panelPushSupported()) {
      setStatus("unsupported");
      return;
    }
    let cancelled = false;
    void panelPushIsSubscribed().then((on) => {
      if (cancelled) return;
      setStatus(on ? "on" : "off");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggle() {
    if (status === "busy" || status === "loading" || status === "unsupported") return;
    setStatus("busy");
    setHint("");
    if (status === "on") {
      await unsubscribePanelPush();
      setStatus("off");
      setHint("Avisos push desactivados en este dispositivo.");
      return;
    }
    const result = await subscribePanelPush();
    if (result.ok) {
      setStatus("on");
      setHint("Avisos push activos: WhatsApp, pedidos e incidencias.");
    } else {
      setStatus("off");
      setHint(result.error);
    }
  }

  if (status === "unsupported") {
    if (compact) return null;
    return (
      <p className="text-sm text-muted">
        Este navegador no admite avisos push. Prueba Chrome o Edge en escritorio, o añade la app a la pantalla de inicio en el móvil.
      </p>
    );
  }

  const label =
    status === "loading" || status === "busy"
      ? "…"
      : status === "on"
        ? compact
          ? "Push on"
          : "Desactivar avisos push"
        : compact
          ? "Push"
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
            ? "inline-flex h-9 items-center rounded-[10px] px-2 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-50"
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
