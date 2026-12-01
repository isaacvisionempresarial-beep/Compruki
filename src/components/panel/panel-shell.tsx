"use client";

import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { PanelInboxAlerts } from "@/components/panel/panel-inbox-alerts";
import { PanelShellHeader } from "@/components/panel/panel-shell-header";
import { PanelShellSidebar, buildNavGroups } from "@/components/panel/panel-shell-nav";
import { PanelShellMobileOverlay } from "@/components/panel/panel-shell-mobile-overlay";
import { PanelQueryProvider, usePanelQuery } from "@/components/panel/use-panel-query";
import { usePanelShellMobileMenu, usePanelShellQuery } from "@/components/panel/use-panel-shell-effects";
import { useRouteFocus } from "@/lib/use-route-focus";

export { usePanelQuery };

type PanelShellProps = {
  children: ReactNode;
  storeName: string;
  actorName: string;
  roleLabel: string;
  initials: string;
  canManageUsers?: boolean;
  canOpenInbox?: boolean;
  /** Badge + deep-link del Inbox (misma prioridad que el home). */
  inboxBadge?: number;
  inboxHref?: string;
  /** @deprecated usar inboxBadge */
  inboxUnread?: number;
  crmOverdue?: number;
};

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
  const resolvedBadge = inboxBadge ?? inboxUnread;
  const resolvedHref =
    inboxHref ??
    (!canOpenInbox
      ? "/panel/whatsapp"
      : inboxUnread > 0
        ? "/panel/inbox?f=awaiting"
        : crmOverdue > 0
          ? "/panel/inbox?f=overdue"
          : "/panel/inbox");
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
      <div className="min-h-dvh bg-canvas">
        <PanelInboxAlerts enabled={canOpenInbox} />
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] lg:block">
          <PanelShellSidebar storeName={storeName} groups={groups} />
        </aside>

        <PanelShellMobileOverlay
          open={open}
          menuRef={menuRef}
          storeName={storeName}
          groups={groups}
          onCloseMenu={() => setOpen(false)}
        />

        <div className="lg:pl-[260px]">
          <PanelShellHeader
            menuButtonRef={menuButtonRef}
            open={open}
            onOpenMenu={() => setOpen(true)}
            query={query}
            onQueryChange={setQuery}
            storeName={storeName}
            initials={initials}
            actorName={actorName}
            roleLabel={roleLabel}
          />
          <main id="contenido" tabIndex={-1} className="px-4 py-3 outline-none sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </PanelQueryProvider>
  );
}