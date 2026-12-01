import type { DashboardOpsCard } from "@/components/panel/dashboard-shared-types";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export function buildInboxOpsCards(ops: OpsSnapshot): DashboardOpsCard[] {
  return [
    {
      label: "WA sin leer",
      value: ops.unread,
      href: "/panel/inbox?f=unread",
      tone: ops.unread > 0 ? "warn" : "ok",
    },
    {
      label: "Chats libres",
      value: ops.freeChats,
      href: "/panel/inbox?f=unassigned",
      tone: ops.freeChats > 0 ? "warn" : "ok",
    },
    {
      label: "Por responder",
      value: ops.awaitingReply,
      href: "/panel/inbox?f=awaiting",
      tone: ops.awaitingReply > 0 ? "warn" : "ok",
    },
    {
      label: "Ventana <2h",
      value: ops.urgentWindow,
      href: "/panel/inbox?f=urgent",
      tone: ops.urgentWindow > 0 ? "danger" : "ok",
    },
    {
      label: "Necesita plantilla",
      value: ops.needsTemplate,
      href: "/panel/inbox?f=template",
      tone: ops.needsTemplate > 0 ? "warn" : "ok",
    },
    {
      label: "Cola bot",
      value: ops.botQueue,
      href: "/panel/inbox?f=bot",
      tone: ops.botQueue > 0 ? "warn" : "ok",
    },
  ];
}
