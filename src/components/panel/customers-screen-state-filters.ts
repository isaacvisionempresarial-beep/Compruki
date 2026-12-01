import { phonesMatchLast10, type CrmContact } from "@/lib/crm-contacts";
import { type BoardFilter } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export function matchesCustomersPanelQuery(
  phone: string,
  name: string,
  panelQuery: string,
  panelDigits: string,
) {
  if (!panelQuery) return true;
  const hay = `${name} ${phone}`.toLocaleLowerCase("es");
  if (hay.includes(panelQuery)) return true;
  if (phonesMatchLast10(phone, panelQuery)) return true;
  if (panelDigits && phone.replace(/\D/g, "").includes(panelDigits)) return true;
  return false;
}

export function filterCustomersBoardTasks({
  openTasks,
  boardFilter,
  actorUserId,
  today,
  panelQuery,
  panelDigits,
}: {
  openTasks: FollowupTask[];
  boardFilter: BoardFilter;
  actorUserId: string;
  today: string;
  panelQuery: string;
  panelDigits: string;
}) {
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
