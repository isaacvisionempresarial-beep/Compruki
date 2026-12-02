"use client";

import { usePathname } from "next/navigation";
import { resolvePanelInboxLink } from "@/components/panel/panel-shell-inbox-href";
import { buildNavGroups } from "@/components/panel/panel-shell-nav";
import type { PanelShellProps } from "@/components/panel/panel-shell-types";
import { usePanelShellMenuState } from "@/components/panel/use-panel-shell-menu-state";

export function usePanelShellState({ canManageUsers = false, canOpenInbox = true, inboxBadge, inboxHref, inboxUnread = 0, crmOverdue = 0 }: Pick<PanelShellProps, "canManageUsers" | "canOpenInbox" | "inboxBadge" | "inboxHref" | "inboxUnread" | "crmOverdue">) {
  const { resolvedBadge, resolvedHref } = resolvePanelInboxLink({ canOpenInbox, inboxBadge, inboxHref, inboxUnread, crmOverdue });
  const groups = buildNavGroups(canManageUsers, resolvedBadge, resolvedHref, crmOverdue);
  const menu = usePanelShellMenuState(usePathname());
  return { groups, ...menu };
}
