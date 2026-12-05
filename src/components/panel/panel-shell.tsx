"use client";
import { PanelShellProvider } from "@/components/panel/panel-shell-provider";
import { PanelShellView } from "@/components/panel/panel-shell-view";
import type { PanelShellProps } from "@/components/panel/panel-shell-types";
import { usePanelShellState } from "@/components/panel/panel-shell-state";

export { usePanelQuery } from "@/components/panel/use-panel-query";

export function PanelShell({
  children,
  storeName,
  actorName,
  roleLabel,
  initials,
  permissions,
  canManageUsers = false,
  canOpenInbox = true,
  inboxBadge,
  inboxHref,
  inboxUnread = 0,
  crmOverdue = 0,
}: PanelShellProps) {
  const shell = usePanelShellState({ permissions, canOpenInbox, inboxBadge, inboxHref, inboxUnread, crmOverdue });
  return (
    <PanelShellProvider shell={shell} canOpenInbox={canOpenInbox}>
      <PanelShellView shell={shell} storeName={storeName} actorName={actorName} roleLabel={roleLabel} initials={initials}>
        {children}
      </PanelShellView>
    </PanelShellProvider>
  );
}