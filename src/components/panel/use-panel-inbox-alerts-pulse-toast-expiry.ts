"use client";

import { useEffect } from "react";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";

export function usePanelInboxAlertsPulseToastExpiry(toast: PanelInboxPulseLatest | null, setToast: (value: PanelInboxPulseLatest | null) => void) {
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 10_000);
    return () => window.clearTimeout(id);
  }, [toast, setToast]);
}
