"use client";

import { PanelInboxAlertsToast } from "@/components/panel/panel-inbox-alerts-toast";
import { usePanelInboxAlertsPulse } from "@/components/panel/use-panel-inbox-alerts-pulse";

/**
 * Avisa en cualquier pantalla del panel (no solo Inbox): toast + pitido
 * cuando suben los no leídos de WhatsApp.
 */
export function PanelInboxAlerts({ enabled }: { enabled: boolean }) {
  const { toast, dismissToast } = usePanelInboxAlertsPulse(enabled);

  if (!toast) return null;

  return <PanelInboxAlertsToast toast={toast} onDismiss={dismissToast} />;
}
