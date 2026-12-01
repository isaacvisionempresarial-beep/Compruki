"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { resolvePanelInboxLink } from "@/components/panel/panel-shell-inbox-href";
import { buildNavGroups } from "@/components/panel/panel-shell-nav";
import type { PanelShellProps } from "@/components/panel/panel-shell-types";
import { usePanelShellMobileMenu, usePanelShellQuery } from "@/components/panel/use-panel-shell-effects";
import { useRouteFocus } from "@/lib/use-route-focus";

export function usePanelShellState({
  canManageUsers = false,
  canOpenInbox = true,
  inboxBadge,
  inboxHref,
  inboxUnread = 0,
  crmOverdue = 0,
}: Pick<
  PanelShellProps,
  "canManageUsers" | "canOpenInbox" | "inboxBadge" | "inboxHref" | "inboxUnread" | "crmOverdue"
>) {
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
  return { groups, open, setOpen, query, setQuery, menuRef, menuButtonRef };
}
