import type { CrmContact } from "@/lib/crm-contacts";
import {
  type BoardFilter,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";
import { CustomersContactsPanelCardFormActions } from "@/components/panel/customers-contacts-panel-card-form-actions";
import { CustomersContactsPanelCardFormFields } from "@/components/panel/customers-contacts-panel-card-form-fields";
import { createFollowupAction } from "@/server/followup-actions";

export function CustomersContactsPanelCardForm({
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
    <form action={createFollowupAction} className="mt-1.5 space-y-1">
      {boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null}
      <CustomersContactsPanelCardFormFields
        contact={contact}
        assignees={assignees}
        tableReady={tableReady}
        crmProReady={crmProReady}
      />
      <CustomersContactsPanelCardFormActions
        contact={contact}
        tableReady={tableReady}
        canOpenInbox={canOpenInbox}
      />
    </form>
  );
}
