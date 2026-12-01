"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { PanelInboxAlerts } from "@/components/panel/panel-inbox-alerts";
import { resolvePanelInboxLink } from "@/components/panel/panel-shell-inbox-href";
import { PanelShellFrame } from "@/components/panel/panel-shell-frame";
import { buildNavGroups } from "@/components/panel/panel-shell-nav";
import type { PanelShellProps } from "@/components/panel/panel-shell-types";
import { PanelQueryProvider, usePanelQuery } from "@/components/panel/use-panel-query";
import { usePanelShellMobileMenu, usePanelShellQuery } from "@/components/panel/use-panel-shell-effects";
import { useRouteFocus } from "@/lib/use-route-focus";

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
  const { resolvedBadge, resolvedHref } = resolvePanelInboxLink({
    canOpenInbox,
    inboxBadge,
    inboxHref,
    inboxUnread,
    crmOverdue,
  });
  const groups = buildNavGroups(canManageUsers, resolvedBadge, resolvedHref, crmOverdue);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  useRouteFocus();

  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  usePanelShellQuery(pathname, setQuery);
  usePanelShellMobileMenu(open, menuRef, menuButtonRef, setOpen);

  return (
    <PanelQueryProvider value={query}>
      <PanelInboxAlerts enabled={canOpenInbox} />
      <PanelShellFrame
        storeName={storeName}
        groups={groups}
        open={open}
        menuRef={menuRef}
        menuButtonRef={menuButtonRef}
        query={query}
        setQuery={setQuery}
        setOpen={setOpen}
        initials={initials}
        actorName={actorName}
        roleLabel={roleLabel}
      >
        {children}
      </PanelShellFrame>
    </PanelQueryProvider>
  );
}
