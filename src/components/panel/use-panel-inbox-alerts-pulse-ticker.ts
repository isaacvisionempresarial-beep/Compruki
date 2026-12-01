"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { MutableRefObject } from "react";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";
import { runPanelInboxAlertsPulseTick } from "@/components/panel/use-panel-inbox-alerts-pulse-tick";

export function usePanelInboxAlertsPulseTicker(
  enabled: boolean, pathname: string, prevUnread: MutableRefObject<number | null>, primed: MutableRefObject<boolean>,
  setToast: Dispatch<SetStateAction<PanelInboxPulseLatest | null>>,
) {
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const tick = () => void runPanelInboxAlertsPulseTick({ cancelled: () => cancelled, pathname, prevUnread, primed, setToast });
    tick(); const id = window.setInterval(tick, 4_000);
    const onVis = () => { if (document.visibilityState === "visible") tick(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelled = true; window.clearInterval(id); document.removeEventListener("visibilitychange", onVis); };
  }, [enabled, pathname, prevUnread, primed, setToast]);
}
