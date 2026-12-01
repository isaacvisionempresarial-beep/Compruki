"use client";

import { PanelInboxAlerts } from "@/components/panel/panel-inbox-alerts";
import { PanelShellView } from "@/components/panel/panel-shell-view";
import type { PanelShellProps } from "@/components/panel/panel-shell-types";
import { usePanelShellState } from "@/components/panel/panel-shell-state";
import { PanelQueryProvider, usePanelQuery } from "@/components/panel/use-panel-query";

export { usePanelQuery };

export function PanelShell({
  children,
  storeName,
  actorName,
  roleLabel,
  initials,
  canManageUsers = false,
  canOpenInbox = true,
  inboxBadge,
  inboxHref,
  inboxUnread = 0,
  crmOverdue = 0,
}: PanelShellProps) {
  const shell = usePanelShellState({
    canManageUsers,
    canOpenInbox,
    inboxBadge,
    inboxHref,
    inboxUnread,
    crmOverdue,
  });

  return (
    <PanelQueryProvider value={shell.query}>
      <PanelInboxAlerts enabled={canOpenInbox} />
      <PanelShellView
        shell={shell}
        storeName={storeName}
        actorName={actorName}
        roleLabel={roleLabel}
        initials={initials}
      >
        {children}
      </PanelShellView>
    </PanelQueryProvider>
  );
}
