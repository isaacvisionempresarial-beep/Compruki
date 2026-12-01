import { type CrmContact } from "@/lib/crm-contacts";
import type { FilterCustomersBoardTasksArgs } from "@/components/panel/customers-screen-state-filters-props";
import { matchesCustomersPanelQuery } from "@/components/panel/customers-screen-state-filters-match";

export { matchesCustomersPanelQuery } from "@/components/panel/customers-screen-state-filters-match";

export function filterCustomersBoardTasks({
  openTasks,
  boardFilter,
  actorUserId,
  today,
  panelQuery,
  panelDigits,
}: FilterCustomersBoardTasksArgs) {
  let list = openTasks;
  if (boardFilter === "mine") {
    list = list.filter((task) => task.assignedTo && task.assignedTo === actorUserId);
  } else if (boardFilter === "overdue") {
    list = list.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today);
  } else if (boardFilter === "today") {
    list = list.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today);
  } else if (boardFilter === "high") {
    list = list.filter((task) => task.priority === "high");
  }
  if (panelQuery) {
    list = list.filter((task) =>
      matchesCustomersPanelQuery(task.phone, task.customerName, panelQuery, panelDigits),
    );
  }
  return list;
}

export function filterCustomersVisibleContacts(
  contacts: CrmContact[],
  panelQuery: string,
  panelDigits: string,
) {
  if (!panelQuery) return contacts;
  return contacts.filter((contact) =>
    matchesCustomersPanelQuery(contact.phone, contact.customerName, panelQuery, panelDigits),
  );
}