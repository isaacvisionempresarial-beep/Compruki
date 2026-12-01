export function resolvePanelInboxLink({
  canOpenInbox,
  inboxBadge,
  inboxHref,
  inboxUnread,
  crmOverdue,
}: {
  canOpenInbox: boolean;
  inboxBadge?: number;
  inboxHref?: string;
  inboxUnread: number;
  crmOverdue: number;
}) {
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
  return { resolvedBadge, resolvedHref };
}
