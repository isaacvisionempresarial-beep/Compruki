/** Badges de filtros Inbox con verdad de servidor (home / deep-link). */
export type InboxFilterBadgeCounts = {
  mine: number;
  unassigned: number;
  unread: number;
  awaiting: number;
  urgent: number;
  template: number;
  bot: number;
  crm: number;
  overdue: number;
  crmhigh: number;
  crmmine: number;
  crmtoday: number;
};

export const PRESSURE_FILTERS = new Set<string>([
  "mine",
  "unassigned",
  "unread",
  "awaiting",
  "urgent",
  "template",
  "bot",
]);

export function emptyFilterBadges(): InboxFilterBadgeCounts {
  return {
    mine: 0,
    unassigned: 0,
    unread: 0,
    awaiting: 0,
    urgent: 0,
    template: 0,
    bot: 0,
    crm: 0,
    overdue: 0,
    crmhigh: 0,
    crmmine: 0,
    crmtoday: 0,
  };
}
