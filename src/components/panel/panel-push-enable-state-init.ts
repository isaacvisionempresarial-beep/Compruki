"use client";

import { useEffect } from "react";
import { panelPushIsSubscribed, panelPushSupported } from "@/lib/panel-push";
import type { PanelPushStatus } from "@/components/panel/panel-push-enable-state";

export function usePanelPushEnableInit(setStatus: (status: PanelPushStatus) => void) {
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
  }, [setStatus]);
}