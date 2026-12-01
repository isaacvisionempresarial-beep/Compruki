export function crmHref(
  filter: "all" | "overdue" | "today" | "high" | "mine",
  inboxFilter: string,
  canOpenInbox: boolean,
) {
  return canOpenInbox
    ? `/panel/inbox?f=${inboxFilter}`
    : filter === "all"
      ? "/panel/clientes"
      : `/panel/clientes?f=${filter}`;
}
