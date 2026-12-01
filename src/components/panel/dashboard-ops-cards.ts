import type { DashboardOpsCard } from "@/components/panel/dashboard-shared-types";
import { buildInboxOpsCards } from "@/components/panel/dashboard-ops-cards-inbox";
import type { OpsSnapshot } from "@/server/ops-snapshot";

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

export function buildOpsCards(ops: OpsSnapshot, canOpenInbox: boolean): DashboardOpsCard[] {
  return [
    ...(canOpenInbox ? buildInboxOpsCards(ops) : []),
    {
      label: "CRM abiertos",
      value: ops.openFollowups,
      href: crmHref("all", "crm", canOpenInbox),
      tone: "ok",
    },
    {
      label: "CRM vencidos",
      value: ops.overdueFollowups,
      href: crmHref("overdue", "overdue", canOpenInbox),
      tone: ops.overdueFollowups > 0 ? "danger" : "ok",
    },
    {
      label: "CRM hoy",
      value: ops.todayFollowups,
      href: crmHref("today", "crmtoday", canOpenInbox),
      tone: ops.todayFollowups > 0 ? "warn" : "ok",
    },
    {
      label: "CRM alta",
      value: ops.highFollowups,
      href: crmHref("high", "crmhigh", canOpenInbox),
      tone: ops.highFollowups > 0 ? "warn" : "ok",
    },
    {
      label: "Míos CRM",
      value: ops.myFollowups,
      href: crmHref("mine", "crmmine", canOpenInbox),
      tone: "ok",
    },
  ];
}
