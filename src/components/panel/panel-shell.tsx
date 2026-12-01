"use client";

import { PanelInboxAlerts } from "@/components/panel/panel-inbox-alerts";
import { PanelShellFrame } from "@/components/panel/panel-shell-frame";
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
      <PanelShellFrame
        storeName={storeName}
        groups={shell.groups}
        open={shell.open}
        menuRef={shell.menuRef}
        menuButtonRef={shell.menuButtonRef}
        query={shell.query}
        setQuery={shell.setQuery}
        setOpen={shell.setOpen}
        initials={initials}
        actorName={actorName}
        roleLabel={roleLabel}
      >
        {children}
      </PanelShellFrame>
    </PanelQueryProvider>
  );
}
