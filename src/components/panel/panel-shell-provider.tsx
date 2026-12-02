"use client";

import type { ReactNode } from "react";
import { PanelInboxAlerts } from "@/components/panel/panel-inbox-alerts";
import { PanelQueryProvider } from "@/components/panel/use-panel-query";
import type { usePanelShellState } from "@/components/panel/panel-shell-state";

export function PanelShellProvider({ shell, canOpenInbox, children }: { shell: ReturnType<typeof usePanelShellState>; canOpenInbox: boolean; children: ReactNode }) {
  return (
    <PanelQueryProvider value={shell.query}>
      <PanelInboxAlerts enabled={canOpenInbox} />
      {children}
    </PanelQueryProvider>
  );
}
