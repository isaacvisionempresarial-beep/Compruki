"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";
import { usePanelInboxAlertsPulseChime } from "@/components/panel/use-panel-inbox-alerts-pulse-chime";
import { usePanelInboxAlertsPulseTicker } from "@/components/panel/use-panel-inbox-alerts-pulse-ticker";
import { usePanelInboxAlertsPulseToastExpiry } from "@/components/panel/use-panel-inbox-alerts-pulse-toast-expiry";

export function usePanelInboxAlertsPulse(enabled: boolean) {
  const pathname = usePathname();
  const [toast, setToast] = useState<PanelInboxPulseLatest | null>(null);
  const prevUnread = useRef<number | null>(null), primed = useRef(false);
  usePanelInboxAlertsPulseChime(enabled);
  usePanelInboxAlertsPulseTicker(enabled, pathname, prevUnread, primed, setToast);
  usePanelInboxAlertsPulseToastExpiry(toast, setToast);
  return { toast, dismissToast: () => setToast(null) };
}
