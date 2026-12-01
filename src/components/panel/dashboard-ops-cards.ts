import type { DashboardOpsCard } from "@/components/panel/dashboard-shared-types";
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
    ...(canOpenInbox
      ? [
          {
            label: "WA sin leer",
            value: ops.unread,
            href: "/panel/inbox?f=unread",
            tone: ops.unread > 0 ? ("warn" as const) : ("ok" as const),
          },
          {
            label: "Chats libres",
            value: ops.freeChats,
            href: "/panel/inbox?f=unassigned",
            tone: ops.freeChats > 0 ? ("warn" as const) : ("ok" as const),
          },
          {
            label: "Por responder",
            value: ops.awaitingReply,
            href: "/panel/inbox?f=awaiting",
            tone: ops.awaitingReply > 0 ? ("warn" as const) : ("ok" as const),
          },
          {
            label: "Ventana <2h",
            value: ops.urgentWindow,
            href: "/panel/inbox?f=urgent",
            tone: ops.urgentWindow > 0 ? ("danger" as const) : ("ok" as const),
          },
          {
            label: "Necesita plantilla",
            value: ops.needsTemplate,
            href: "/panel/inbox?f=template",
            tone: ops.needsTemplate > 0 ? ("warn" as const) : ("ok" as const),
          },
          {
            label: "Cola bot",
            value: ops.botQueue,
            href: "/panel/inbox?f=bot",
            tone: ops.botQueue > 0 ? ("warn" as const) : ("ok" as const),
          },
        ]
      : []),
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