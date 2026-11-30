import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export type AgentPendingSummary = {
  total: number;
  pedidos: number;
  borradores: number;
  preguntas: number;
  seguimientos: number;
  preview: Array<{
    id: string;
    kind: "pedido" | "borrador" | "pregunta" | "seguimiento";
    label: string;
    detail: string;
    href: string;
  }>;
};

export type AgentHomeBriefView = {
  openaiConnected: boolean;
  periodLabel: string;
  monthRuns: number;
  monthCostEstimateCop: number;
};

export type DashboardOpsCard = {
  label: string;
  value: number;
  href: string;
  tone: "ok" | "warn" | "danger";
};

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

export function OrderListPhrase({ numbers, lead }: { numbers: string[]; lead: "de" | ":" }) {
  if (numbers.length === 0) return null;
  return (
    <>
      {lead === "de" ? " de " : ": "}
      {numbers.map((number, index) => (
        <span key={number}>
          {index === 0 ? "" : index === numbers.length - 1 ? " y " : ", "}
          <Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">
            {number}
          </Link>
        </span>
      ))}
    </>
  );
}