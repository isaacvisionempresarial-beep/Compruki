import type { CrmAssignee } from "@/components/panel/customers-screen-shared";

export function customersAssigneeLabel(assignees: CrmAssignee[], userId: string) {
  return userId ? assignees.find((item) => item.userId === userId)?.name || "Asignado" : "Libre";
}
