"use client";

import { useState } from "react";
import { subscribePanelPush, unsubscribePanelPush } from "@/lib/panel-push";
import { usePanelPushEnableInit } from "@/components/panel/panel-push-enable-state-init";

export type PanelPushStatus = "loading" | "unsupported" | "off" | "on" | "busy";

export function usePanelPushEnable() {
  const [status, setStatus] = useState<PanelPushStatus>("loading");
  const [hint, setHint] = useState("");
  usePanelPushEnableInit(setStatus);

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