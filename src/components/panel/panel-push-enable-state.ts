"use client";

import { useEffect, useState } from "react";
import {
  panelPushIsSubscribed,
  panelPushSupported,
  subscribePanelPush,
  unsubscribePanelPush,
} from "@/lib/panel-push";

export type PanelPushStatus = "loading" | "unsupported" | "off" | "on" | "busy";

export function usePanelPushEnable() {
  const [status, setStatus] = useState<PanelPushStatus>("loading");
  const [hint, setHint] = useState("");

  useEffect(() => {
    if (!panelPushSupported()) {
      setStatus("unsupported");
      return;
    }
    let cancelled = false;
    void panelPushIsSubscribed()
      .then((on) => {
        if (cancelled) return;
        setStatus(on ? "on" : "off");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("off");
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

  return { status, hint, toggle };
}