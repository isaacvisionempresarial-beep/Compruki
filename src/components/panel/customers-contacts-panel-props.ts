import type { CrmContact } from "@/lib/crm-contacts";
import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";

export type CustomersContactsPanelProps = {
  contacts: CrmContact[];
  /** true cuando no hay contactos en absoluto (vs. filtro vacío). */
  allContactsEmpty: boolean;
  assignees: CrmAssignee[];
  tableReady: boolean;
  crmProReady: boolean;
  boardFilter: BoardFilter;
  canOpenInbox: boolean;
};