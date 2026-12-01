export type InboxPageFilter =
  | "all"
  | "mine"
  | "unassigned"
  | "unread"
  | "awaiting"
  | "urgent"
  | "template"
  | "bot"
  | "crm"
  | "overdue"
  | "crmhigh"
  | "crmmine"
  | "crmtoday";

const FILTERS = new Set<string>([
  "mine",
  "unassigned",
  "unread",
  "awaiting",
  "urgent",
  "template",
  "bot",
  "crm",
  "overdue",
  "crmhigh",
  "crmmine",
  "crmtoday",
]);

export function resolveInboxPageFilter(raw: string | undefined): InboxPageFilter {
  const value = (raw ?? "").trim().toLowerCase();
  return FILTERS.has(value) ? (value as InboxPageFilter) : "all";
}
