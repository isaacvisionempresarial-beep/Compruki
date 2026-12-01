import type { CrmContact } from "@/lib/crm-contacts";
import {
  crmCtrl as ctrl,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";
import { CustomersContactsPanelCardFormSelects } from "@/components/panel/customers-contacts-panel-card-form-selects";

export function CustomersContactsPanelCardFormFields({
  contact,
  assignees,
  tableReady,
  crmProReady,
}: {
  contact: CrmContact;
  assignees: CrmAssignee[];
  tableReady: boolean;
  crmProReady: boolean;
}) {
  return (
    <>
      <input type="hidden" name="phone" value={contact.phone} />
      <input type="hidden" name="customerName" value={contact.customerName} />
      <input type="hidden" name="orderNumber" value={contact.latestOrderNumber} />
      <CustomersContactsPanelCardFormSelects
        assignees={assignees}
        tableReady={tableReady}
        crmProReady={crmProReady}
      />
      <input
        name="note"
        required
        maxLength={400}
        placeholder="Nota del seguimiento"
        disabled={!tableReady}
        className={ctrl}
      />
    </>
  );
}
