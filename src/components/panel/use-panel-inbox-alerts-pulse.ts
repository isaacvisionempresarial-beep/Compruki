"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";
import { runPanelInboxAlertsPulseTick } from "@/components/panel/use-panel-inbox-alerts-pulse-tick";
import { usePanelInboxAlertsPulseChime } from "@/components/panel/use-panel-inbox-alerts-pulse-chime";
import { usePanelInboxAlertsPulseToastExpiry } from "@/components/panel/use-panel-inbox-alerts-pulse-toast-expiry";

export function usePanelInboxAlertsPulse(enabled: boolean) {
  const pathname = usePathname();
  const [toast, setToast] = useState<PanelInboxPulseLatest | null>(null);
  const prevUnread = useRef<number | null>(null), primed = useRef(false);
  usePanelInboxAlertsPulseChime(enabled);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const tick = () => void runPanelInboxAlertsPulseTick({ cancelled: () => cancelled, pathname, prevUnread, primed, setToast });
    tick(); const id = window.setInterval(tick, 4_000);
    const onVis = () => { if (document.visibilityState === "visible") tick(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelled = true; window.clearInterval(id); document.removeEventListener("visibilitychange", onVis); };
  }, [enabled, pathname]);
  usePanelInboxAlertsPulseToastExpiry(toast, setToast);
  return { toast, dismissToast: () => setToast(null) };
}
