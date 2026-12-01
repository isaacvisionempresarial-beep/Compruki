"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";
import { runPanelInboxAlertsPulseTick } from "@/components/panel/use-panel-inbox-alerts-pulse-tick";
import { usePanelInboxAlertsPulseChime } from "@/components/panel/use-panel-inbox-alerts-pulse-chime";

export function usePanelInboxAlertsPulse(enabled: boolean) {
  const pathname = usePathname();
  const [toast, setToast] = useState<PanelInboxPulseLatest | null>(null);
  const prevUnread = useRef<number | null>(null);
  const primed = useRef(false);

  usePanelInboxAlertsPulseChime(enabled);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const tick = () =>
      void runPanelInboxAlertsPulseTick({
        cancelled: () => cancelled,
        pathname,
        prevUnread,
        primed,
        setToast,
      });

    tick();
    const id = window.setInterval(tick, 4_000);
    const onVis = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelled = true;
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [enabled, pathname]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 10_000);
    return () => window.clearTimeout(id);
  }, [toast]);

  return { toast, dismissToast: () => setToast(null) };
}