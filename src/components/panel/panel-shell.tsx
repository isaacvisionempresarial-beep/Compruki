"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PanelInboxAlerts } from "@/components/panel/panel-inbox-alerts";
import { PanelShellHeader } from "@/components/panel/panel-shell-header";
import { PanelShellSidebar, buildNavGroups } from "@/components/panel/panel-shell-nav";
import { PanelQueryProvider, usePanelQuery } from "@/components/panel/use-panel-query";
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

  // Deep-link: /panel/pedidos?q=57300… precarga la búsqueda del panel.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("q");
    setQuery(q?.trim() || "");
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const menuButton = menuButtonRef;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu?.querySelector<HTMLElement>("[data-close]")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const items = Array.from(
        menu.querySelectorAll<HTMLElement>("button, a, input, select, textarea, [tabindex]:not([tabindex='-1'])"),
      ).filter((item) => !item.hasAttribute("disabled"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      (previouslyFocused ?? menuButton.current)?.focus();
    };
  }, [open]);

  return (
    <PanelQueryProvider value={query}>
      <div className="min-h-dvh bg-canvas">
        <PanelInboxAlerts enabled={canOpenInbox} />
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] lg:block">
          <PanelShellSidebar storeName={storeName} groups={groups} />
        </aside>

        {open ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <button type="button" className="absolute inset-0 bg-primary-dark/50" aria-label="Cerrar menú" onClick={() => setOpen(false)} />
            <div
              ref={menuRef}
              id="panel-menu-movil"
              className="absolute inset-y-0 left-0 w-[min(100%,260px)]"
              role="dialog"
              aria-modal="true"
              aria-label="Menú del panel"
            >
              <PanelShellSidebar storeName={storeName} groups={groups} onCloseMenu={() => setOpen(false)} showClose />
            </div>
          </div>
        ) : null}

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