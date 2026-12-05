import type { ReactNode } from "react";
import type { PanelPermissions } from "@/lib/panel-permissions";

export type PanelShellProps = {
  children: ReactNode;
  storeName: string;
  actorName: string;
  roleLabel: string;
  initials: string;
  permissions: PanelPermissions;
  canManageUsers?: boolean;
  canOpenInbox?: boolean;
  inboxBadge?: number;
  inboxHref?: string;
  /** @deprecated usar inboxBadge */
  inboxUnread?: number;
  crmOverdue?: number;
};