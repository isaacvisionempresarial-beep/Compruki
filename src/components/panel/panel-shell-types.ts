import type { ReactNode } from "react";

export type PanelShellProps = {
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
