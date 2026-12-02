import { type CrmContact } from "@/lib/crm-contacts";
import type { FilterCustomersBoardTasksArgs } from "@/components/panel/customers-screen-state-filters-props";
import { matchesCustomersPanelQuery } from "@/components/panel/customers-screen-state-filters-match";

export { matchesCustomersPanelQuery } from "@/components/panel/customers-screen-state-filters-match";

export function filterCustomersBoardTasks({ openTasks, boardFilter, actorUserId, today, panelQuery, panelDigits }: FilterCustomersBoardTasksArgs) {
  const list = boardFilter === "mine" ? openTasks.filter((task) => task.assignedTo && task.assignedTo === actorUserId)
    : boardFilter === "overdue" ? openTasks.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today)
    : boardFilter === "today" ? openTasks.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today)
    : boardFilter === "high" ? openTasks.filter((task) => task.priority === "high") : openTasks;
  return panelQuery ? list.filter((task) => matchesCustomersPanelQuery(task.phone, task.customerName, panelQuery, panelDigits)) : list;
}

export function filterCustomersVisibleContacts(contacts: CrmContact[], panelQuery: string, panelDigits: string) {
  return panelQuery ? contacts.filter((contact) => matchesCustomersPanelQuery(contact.phone, contact.customerName, panelQuery, panelDigits)) : contacts;
}
