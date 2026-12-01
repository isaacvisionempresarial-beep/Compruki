"use client";

import { useEffect } from "react";
import { unlockInboxArrivalChime } from "@/lib/inbox-arrival-chime";

export function usePanelInboxAlertsPulseChime(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const unlock = () => unlockInboxArrivalChime();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [enabled]);
}