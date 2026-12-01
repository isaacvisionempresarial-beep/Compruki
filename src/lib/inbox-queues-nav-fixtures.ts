import type { InboxConversation } from "@/server/whatsapp-inbox";

export const CRM_CHIP_FIXTURE = {
  id: "f1",
  overdue: true,
  high: false,
  dueToday: false,
  assignedTo: "u1",
};

/** Colas de navegación vacías salvo `awaitingQueue`. */
export function navQueuesFixture(awaitingQueue: InboxConversation[]) {
  const empty: InboxConversation[] = [];
  return {
    awaitingQueue,
    urgentQueue: empty,
    templateQueue: empty,
    crmQueue: empty,
    overdueQueue: empty,
    crmHighQueue: empty,
    crmMineQueue: empty,
    crmTodayQueue: empty,
  };
}
