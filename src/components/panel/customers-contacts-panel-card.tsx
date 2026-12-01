import type { CrmContact } from "@/lib/crm-contacts";
import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import { CustomersContactsPanelCardForm } from "@/components/panel/customers-contacts-panel-card-form";

export function CustomersContactsPanelCard({
  contact,
  boardFilter,
  assignees,
  tableReady,
  crmProReady,
  canOpenInbox,
}: {
  contact: CrmContact;
  boardFilter: BoardFilter;
  assignees: CrmAssignee[];
  tableReady: boolean;
  crmProReady: boolean;
  canOpenInbox: boolean;
}) {
  return (
    <li className="elevate-1 rounded-[10px] border border-line bg-card px-2.5 py-2">
      <p className="text-[13px] font-semibold">{contact.customerName}</p>
      <p className="mt-0.5 text-[10px] text-muted">
        {contact.phone}
        {contact.openFollowups > 0 ? ` · ${contact.openFollowups} ab.` : ""}
        {" · "}
        {contact.latestOrderNumber}
      </p>
      <CustomersContactsPanelCardForm
        contact={contact}
        boardFilter={boardFilter}
        assignees={assignees}
        tableReady={tableReady}
        crmProReady={crmProReady}
        canOpenInbox={canOpenInbox}
      />
    </li>
  );
}
